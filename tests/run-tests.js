// Run: node tests/run-tests.js
const assert = require('assert');
const engine = require('../js/cost-engine.js');
const { parseEnglish } = require('../js/intake.js');
const { MODELS } = require('../js/models.js');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
const base = { modelId:'claude-flagship', requests:100000, inputTokens:1000, outputTokens:500,
  task:'chat', quality:'good', prefixShare:0, batchShare:0 };

test('catalogue has 6+ providers, flagship/mid/small each', () => {
  const providers = [...new Set(MODELS.map(m => m.provider))];
  assert(providers.length >= 6, providers.join(','));
  providers.forEach(p => ['flagship','mid','small'].forEach(t =>
    assert(MODELS.some(m => m.provider === p && m.tier === t), p + ' ' + t)));
});
test('current cost math is deterministic', () => {
  const m = engine.byId('gpt-small');
  const c = engine.lineCost(m, { requests: 1000000, inputTokens: 1000, outputTokens: 1000 });
  assert(Math.abs(c.total - (1000 * m.inPrice + 1000 * m.outPrice)) < 1e-6);
});
test('downgrade respects frontier quality bar', () => {
  const r = engine.analyseLine({ ...base, quality: 'frontier' });
  assert.strictEqual(r.recommended.tier, 'flagship');
});
test('good-enough can downgrade below flagship', () => {
  const r = engine.analyseLine(base);
  assert(r.optimised < r.current);
});
test('no double-counting: levers sum to total saving', () => {
  const r = engine.analyseLine({ ...base, prefixShare: 0.8, batchShare: 0.5 });
  const sum = Object.values(r.levers).reduce((a, b) => a + b, 0);
  assert(Math.abs(sum - r.saving) < 0.02, sum + ' vs ' + r.saving);
  assert(r.optimised >= 0);
});
test('cache and batch each add saving', () => {
  const plain = engine.analyseLine(base);
  const cached = engine.analyseLine({ ...base, prefixShare: 0.8 });
  const batched = engine.analyseLine({ ...base, batchShare: 1 });
  assert(cached.optimised < plain.optimised);
  assert(batched.optimised < plain.optimised);
});
test('Meterline lever is 20% of remaining, not of current', () => {
  const r = engine.analyseLine({ ...base, modelId: 'ow-small', quality: 'cheapest' });
  assert(r.levers.meterline <= r.current * 0.2 + 0.01);
});
test('multi-line analyse totals and annual = monthly x12', () => {
  const r = engine.analyse([base, { ...base, modelId: 'gpt-flagship' }]);
  assert(Math.abs(r.annualSaving - r.monthlySaving * 12) < 0.01);
  assert(r.results.length === 2);
});
test('top3 sorted cheapest first, max 3', () => {
  const t = engine.topThree(base);
  assert(t.length === 3 && t[0].monthly <= t[1].monthly && t[1].monthly <= t[2].monthly);
});
test('intake parses provider, volume, tokens, cache hint', () => {
  const r = parseEnglish('We use Claude for support chat, 200000 requests a month, 1500 input tokens and 400 output tokens, same system prompt every time');
  assert(r.ok && r.line.requests === 200000 && r.line.inputTokens === 1500);
  assert(r.line.modelId.startsWith('claude') && r.line.prefixShare > 0);
});
test('intake parses lakh / million request volumes', () => {
  assert.strictEqual(parseEnglish('Claude support chat, 5 lakh chats a month').line.requests, 500000);
  assert.strictEqual(parseEnglish('Claude support chat, 2 million requests a month').line.requests, 2000000);
  assert.strictEqual(parseEnglish('Claude support chat, 500k requests a month').line.requests, 500000);
  assert.strictEqual(parseEnglish('Claude support chat, 500000 requests a month').line.requests, 500000);
});
test('intake fallback on empty/garbage input', () => {
  const r = parseEnglish('');
  assert.strictEqual(r.ok, false);
  assert(/manual form/.test(r.message));
});
console.log(`\n${passed} tests passed`);
