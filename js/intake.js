// Plain-English intake.
// Day 1: rule-based fallback parser (works with AI off).
// TODO (Day 2-3): serverless LLM endpoint returning validated JSON schema,
// rate-limited, daily spend cap, inferred fields marked in UI. See PROMPTS.md.
(function (root) {
  function parseEnglish(text) {
    const t = String(text || '').toLowerCase();
    const inferred = [];
    const num = (re, fallback, label) => {
      const m = t.match(re);
      if (m) { inferred.push(label); return parseFloat(m[1].replace(/,/g, '')); }
      return fallback;
    };
    let requests = num(/([\d,]+(?:\.\d+)?)\s*(?:k|thousand|lakh|lac|million|crore|m)?\s*(?:requests|calls|queries|chats)/, 100000, 'requests');
    const unit = t.match(/[\d,]+(?:\.\d+)?\s*(k|thousand|lakh|lac|million|crore|m)\s*(?:requests|calls|queries|chats)/);
    if (unit) {
      const mult = { k: 1000, thousand: 1000, lakh: 100000, lac: 100000, million: 1000000, m: 1000000, crore: 10000000 }[unit[1]];
      if (mult && requests < mult) requests *= mult;
    }
    const inputTokens = num(/([\d,]+)\s*(?:input|prompt)\s*tokens/, 1000, 'inputTokens');
    const outputTokens = num(/([\d,]+)\s*(?:output|response|completion)\s*tokens/, 500, 'outputTokens');
    const prefixShare = /same (?:system )?prompt|repeated|cache/.test(t) ? 0.6 : 0;
    if (prefixShare) inferred.push('prefixShare');
    const batchShare = /batch|overnight|can wait|24 ?h/.test(t) ? 0.5 : 0;
    if (batchShare) inferred.push('batchShare');

    let task = 'chat';
    if (/classif|extract|tag|label/.test(t)) task = 'classification/extraction';
    else if (/summar/.test(t)) task = 'summarisation';
    else if (/code|coding|program/.test(t)) task = 'code generation';
    else if (/rag|document|q&a|knowledge base/.test(t)) task = 'RAG/Q&A';
    else if (/agent|multi-step|workflow/.test(t)) task = 'agentic/multi-step';
    if (task !== 'chat') inferred.push('task');

    let quality = 'good';
    if (/frontier|best quality|must stay|highest quality/.test(t)) quality = 'frontier';
    else if (/cheapest|lowest cost|budget/.test(t)) quality = 'cheapest';

    let modelId = 'gpt-flagship';
    if (/claude|anthropic/.test(t)) modelId = /opus|flagship|best/.test(t) ? 'claude-flagship' : 'claude-mid';
    else if (/gemini|google/.test(t)) modelId = 'gemini-flagship';
    else if (/mistral/.test(t)) modelId = 'mistral-flagship';
    else if (/deepseek/.test(t)) modelId = 'deepseek-flagship';
    else if (/llama|open.?weight|groq|together/.test(t)) modelId = 'ow-flagship';
    else if (/gpt|openai/.test(t)) modelId = /mini|small|cheap/.test(t) ? 'gpt-small' : 'gpt-flagship';

    const ok = t.trim().length >= 10;
    return {
      ok,
      message: ok ? 'Filled from your description. Please review the fields below — inferred values are marked.'
                  : 'Could not understand that. Please use the manual form below.',
      line: { modelId, requests, inputTokens, outputTokens, task, quality, prefixShare, batchShare },
      inferred,
    };
  }
  const api = { parseEnglish };
  if (typeof module !== 'undefined') module.exports = api;
  root.MeterlineIntake = api;
})(typeof window !== 'undefined' ? window : globalThis);
