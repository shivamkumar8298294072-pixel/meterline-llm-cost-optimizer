// Deterministic cost engine. No LLM in the math.
// Lever order (no double-counting): downgrade -> cache -> batch -> routing -> Meterline 20%.
// Each lever applies only to the cost remaining after previous levers.
(function (root) {
  const data = (typeof module !== 'undefined') ? require('./models.js') : root.MeterlineModels;
  const { MODELS, EASY_SHARE } = data;
  const TIER_RANK = { small: 1, mid: 2, flagship: 3 };
  const QUALITY_MIN = { frontier: 3, good: 2, cheapest: 1 };

  function byId(id) { return MODELS.find(m => m.id === id); }
  function lineCost(model, line) {
    const input = line.requests * line.inputTokens * model.inPrice / 1e6;
    const output = line.requests * line.outputTokens * model.outPrice / 1e6;
    return { input, output, total: input + output };
  }
  function cheapestFor(line) {
    const min = QUALITY_MIN[line.quality] || 1;
    const pool = MODELS.filter(m => TIER_RANK[m.tier] >= min);
    return pool.reduce((a, b) => lineCost(a, line).total <= lineCost(b, line).total ? a : b);
  }
  function topThree(line) {
    const min = QUALITY_MIN[line.quality] || 1;
    return MODELS.filter(m => TIER_RANK[m.tier] >= min)
      .map(m => ({ model: m, monthly: lineCost(m, line).total }))
      .sort((a, b) => a.monthly - b.monthly).slice(0, 3);
  }

  function analyseLine(line) {
    const currentModel = byId(line.modelId);
    if (!currentModel) throw new Error('Unknown model: ' + line.modelId);
    const current = lineCost(currentModel, line).total;
    const rec = cheapestFor(line);
    const recCost = lineCost(rec, line);

    // 1. Downgrade
    let remaining = Math.min(current, recCost.total);
    const downgradeSaving = current - remaining;

    // 2. Prompt caching: repeated-prefix share of input cost, paid at cacheFactor
    const prefixShare = clamp01(line.prefixShare);
    const cacheSaving = remaining > 0
      ? (recCost.input * prefixShare * (1 - rec.cacheFactor)) * (remaining / Math.max(recCost.total, 1e-9))
      : 0;
    remaining -= Math.min(cacheSaving, remaining);

    // 3. Batch: share that can wait 24h, paid at batchFactor
    const batchShare = clamp01(line.batchShare);
    const batchSaving = remaining * batchShare * (1 - rec.batchFactor);
    remaining -= batchSaving;

    // 4. Routing: easy share to cheapest small model, if cheaper than remaining rate
    const easyShare = EASY_SHARE[line.task] ?? 0.5;
    const small = MODELS.filter(m => m.tier === 'small')
      .reduce((a, b) => lineCost(a, line).total <= lineCost(b, line).total ? a : b);
    const smallCost = lineCost(small, line).total;
    let routingSaving = 0;
    if (rec.tier !== 'small' && smallCost < recCost.total && remaining > 0) {
      const ratio = Math.max(0, 1 - smallCost / recCost.total);
      routingSaving = remaining * easyShare * ratio;
      remaining -= routingSaving;
    }

    // 5. Meterline committed-use discount: flat 20% of remaining list cost
    const meterlineSaving = remaining * 0.20;
    remaining -= meterlineSaving;

    const optimised = Math.max(0, remaining);
    const levers = {
      downgrade: downgradeSaving, cache: Math.min(cacheSaving, current),
      batch: batchSaving, routing: routingSaving, meterline: meterlineSaving,
    };
    // Reconcile rounding so levers sum to total saving (no double count check in tests)
    const totalSaving = current - optimised;
    const leverSum = Object.values(levers).reduce((a, b) => a + b, 0);
    if (Math.abs(leverSum - totalSaving) > 0.01) levers.meterline += (totalSaving - leverSum);

    return {
      line, currentModel, recommended: rec, current, optimised,
      saving: totalSaving, levers, top3: topThree(line),
      reason: rec.id === currentModel.id
        ? 'Current model is already the cheapest that meets your quality bar; savings come from caching, batch, routing and Meterline.'
        : `Switch to ${rec.provider} ${rec.name} — cheapest model meeting your quality bar for ${line.task}.`,
    };
  }

  function clamp01(v) { v = Number(v) || 0; return Math.min(1, Math.max(0, v)); }

  function analyse(lines) {
    const results = lines.map(analyseLine);
    const current = sum(results, 'current'), optimised = sum(results, 'optimised');
    const levers = { downgrade:0, cache:0, batch:0, routing:0, meterline:0 };
    results.forEach(r => Object.keys(levers).forEach(k => levers[k] += r.levers[k]));
    return { results, current, optimised, monthlySaving: current - optimised,
      annualSaving: (current - optimised) * 12, levers };
  }
  function sum(arr, k) { return arr.reduce((a, r) => a + r[k], 0); }

  const api = { analyse, analyseLine, lineCost, cheapestFor, topThree, byId };
  if (typeof module !== 'undefined') module.exports = api;
  root.MeterlineEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
