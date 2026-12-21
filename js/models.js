// Pricing verified 2026-12-19 to 2026-12-21 (Day 3-4, see PRICING_SOURCES.md).
// DeepSeek rows use peak rates; off-peak is exactly half (see PRICING_SOURCES.md).
// Prices are USD per 1M tokens: input / output.
(function (root) {
  const MODELS = [
    // OpenAI
    { id:'gpt-flagship', provider:'OpenAI', name:'GPT-6.3 Astra', tier:'flagship', inPrice:8, outPrice:40, cacheFactor:0.05, batchFactor:0.5 },
    { id:'gpt-mid', provider:'OpenAI', name:'GPT-6.2 Sol', tier:'mid', inPrice:2, outPrice:10, cacheFactor:0.1, batchFactor:0.5 },
    { id:'gpt-small', provider:'OpenAI', name:'GPT-6 Luna', tier:'small', inPrice:0.10, outPrice:0.50, cacheFactor:0.1, batchFactor:0.5 },
    // Anthropic
    { id:'claude-flagship', provider:'Anthropic', name:'Claude Fable 5.2', tier:'flagship', inPrice:8, outPrice:40, cacheFactor:0.1, batchFactor:0.5 },
    { id:'claude-mid', provider:'Anthropic', name:'Claude Sonnet 5.5', tier:'mid', inPrice:2, outPrice:10, cacheFactor:0.1, batchFactor:0.5 },
    { id:'claude-small', provider:'Anthropic', name:'Claude Haiku 5.5', tier:'small', inPrice:0.10, outPrice:0.50, cacheFactor:0.1, batchFactor:0.5 },
    // Google Gemini
    { id:'gemini-flagship', provider:'Google Gemini', name:'Gemini 4 Carbon', tier:'flagship', inPrice:4, outPrice:20, cacheFactor:0.25, batchFactor:0.5 },
    { id:'gemini-mid', provider:'Google Gemini', name:'Gemini 3.8 Flash', tier:'mid', inPrice:0.75, outPrice:3.75, cacheFactor:0.25, batchFactor:0.5 },
    { id:'gemini-small', provider:'Google Gemini', name:'Gemini 3.5 Flash-Lite', tier:'small', inPrice:0.30, outPrice:2.50, cacheFactor:0.25, batchFactor:0.5 },
    // Mistral (official pricing, checked 2026-12-21)
    { id:'mistral-flagship', provider:'Mistral', name:'Mistral Large 4', tier:'flagship', inPrice:0.70, outPrice:2.10, cacheFactor:0.1, batchFactor:0.5 },
    { id:'mistral-mid', provider:'Mistral', name:'Mistral Small 4', tier:'mid', inPrice:0.15, outPrice:0.60, cacheFactor:0.1, batchFactor:0.5 },
    { id:'mistral-small', provider:'Mistral', name:'Ministral 3 3B', tier:'small', inPrice:0.10, outPrice:0.10, cacheFactor:0.1, batchFactor:0.5 },
    // DeepSeek (official pricing, peak rates; off-peak = half)
    { id:'deepseek-flagship', provider:'DeepSeek', name:'DeepSeek V4 Pro (peak)', tier:'flagship', inPrice:1.32, outPrice:3.96, cacheFactor:0.033, batchFactor:1 },
    { id:'deepseek-mid', provider:'DeepSeek', name:'DeepSeek V4.1 Flash (peak)', tier:'mid', inPrice:0.30, outPrice:1.20, cacheFactor:0.02, batchFactor:1 },
    { id:'deepseek-small', provider:'DeepSeek', name:'DeepSeek V4.1 Flash (off-peak)', tier:'small', inPrice:0.15, outPrice:0.60, cacheFactor:0.02, batchFactor:1 },
    // Open-weight hosted on Together AI (checked 2026-12-21): cached-input
    // prices published per model; Batch API up to 50% off on selected models.
    // (Groq/Together no longer list a public Llama chat price with cache/batch,
    // so these rows use Together's current open-weight serverless card.)
    { id:'ow-flagship', provider:'Open-weight (hosted)', name:'GLM-5.3 (Together)', tier:'flagship', inPrice:1.40, outPrice:4.40, cacheFactor:0.186, batchFactor:0.5 },
    { id:'ow-mid', provider:'Open-weight (hosted)', name:'GLM-5.3 Flash (Together)', tier:'mid', inPrice:0.15, outPrice:0.50, cacheFactor:0.2, batchFactor:0.5 },
    { id:'ow-small', provider:'Open-weight (hosted)', name:'MiniMax M3.1 Flash (Together)', tier:'small', inPrice:0.15, outPrice:0.60, cacheFactor:0.1, batchFactor:0.5 },
  ];
  const TASKS = ['chat','classification/extraction','summarisation','code generation','RAG/Q&A','agentic/multi-step'];
  // Share of traffic assumed "easy" for routing, by task. Assumption, tune later.
  const EASY_SHARE = { 'chat':0.5, 'classification/extraction':0.8, 'summarisation':0.6, 'code generation':0.3, 'RAG/Q&A':0.5, 'agentic/multi-step':0.2 };
  if (typeof module !== 'undefined') module.exports = { MODELS, TASKS, EASY_SHARE };
  root.MeterlineModels = { MODELS, TASKS, EASY_SHARE };
})(typeof window !== 'undefined' ? window : globalThis);
