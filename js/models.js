// SAMPLE pricing for Day 1 scaffold ONLY. Verify every price on official
// provider pricing pages before submission (see PRICING_SOURCES.md).
// Prices are USD per 1M tokens: input / output.
(function (root) {
  const MODELS = [
    // OpenAI
    { id:'gpt-flagship', provider:'OpenAI', name:'GPT Flagship (sample)', tier:'flagship', inPrice:5, outPrice:15, cacheFactor:0.1, batchFactor:0.5 },
    { id:'gpt-mid', provider:'OpenAI', name:'GPT Mid (sample)', tier:'mid', inPrice:1, outPrice:4, cacheFactor:0.1, batchFactor:0.5 },
    { id:'gpt-small', provider:'OpenAI', name:'GPT Small (sample)', tier:'small', inPrice:0.15, outPrice:0.6, cacheFactor:0.1, batchFactor:0.5 },
    // Anthropic
    { id:'claude-flagship', provider:'Anthropic', name:'Claude Flagship (sample)', tier:'flagship', inPrice:15, outPrice:75, cacheFactor:0.1, batchFactor:0.5 },
    { id:'claude-mid', provider:'Anthropic', name:'Claude Mid (sample)', tier:'mid', inPrice:3, outPrice:15, cacheFactor:0.1, batchFactor:0.5 },
    { id:'claude-small', provider:'Anthropic', name:'Claude Small (sample)', tier:'small', inPrice:0.8, outPrice:4, cacheFactor:0.1, batchFactor:0.5 },
    // Google Gemini
    { id:'gemini-flagship', provider:'Google Gemini', name:'Gemini Flagship (sample)', tier:'flagship', inPrice:2.5, outPrice:10, cacheFactor:0.25, batchFactor:0.5 },
    { id:'gemini-mid', provider:'Google Gemini', name:'Gemini Mid (sample)', tier:'mid', inPrice:0.3, outPrice:2.5, cacheFactor:0.25, batchFactor:0.5 },
    { id:'gemini-small', provider:'Google Gemini', name:'Gemini Small (sample)', tier:'small', inPrice:0.1, outPrice:0.4, cacheFactor:0.25, batchFactor:0.5 },
    // Mistral
    { id:'mistral-flagship', provider:'Mistral', name:'Mistral Flagship (sample)', tier:'flagship', inPrice:2, outPrice:6, cacheFactor:0.1, batchFactor:0.5 },
    { id:'mistral-mid', provider:'Mistral', name:'Mistral Mid (sample)', tier:'mid', inPrice:0.4, outPrice:2, cacheFactor:0.1, batchFactor:0.5 },
    { id:'mistral-small', provider:'Mistral', name:'Mistral Small (sample)', tier:'small', inPrice:0.1, outPrice:0.3, cacheFactor:0.1, batchFactor:0.5 },
    // DeepSeek
    { id:'deepseek-flagship', provider:'DeepSeek', name:'DeepSeek Flagship (sample)', tier:'flagship', inPrice:0.55, outPrice:2.19, cacheFactor:0.1, batchFactor:1 },
    { id:'deepseek-mid', provider:'DeepSeek', name:'DeepSeek Mid (sample)', tier:'mid', inPrice:0.27, outPrice:1.1, cacheFactor:0.1, batchFactor:1 },
    { id:'deepseek-small', provider:'DeepSeek', name:'DeepSeek Small (sample)', tier:'small', inPrice:0.14, outPrice:0.28, cacheFactor:0.1, batchFactor:1 },
    // Open-weight hosted (Llama via Groq/Together-style host)
    { id:'llama-flagship', provider:'Open-weight (hosted)', name:'Llama Large hosted (sample)', tier:'flagship', inPrice:0.9, outPrice:0.9, cacheFactor:0.5, batchFactor:0.5 },
    { id:'llama-mid', provider:'Open-weight (hosted)', name:'Llama Mid hosted (sample)', tier:'mid', inPrice:0.35, outPrice:0.4, cacheFactor:0.5, batchFactor:0.5 },
    { id:'llama-small', provider:'Open-weight (hosted)', name:'Llama Small hosted (sample)', tier:'small', inPrice:0.05, outPrice:0.08, cacheFactor:0.5, batchFactor:0.5 },
  ];
  const TASKS = ['chat','classification/extraction','summarisation','code generation','RAG/Q&A','agentic/multi-step'];
  // Share of traffic assumed "easy" for routing, by task. Assumption, tune later.
  const EASY_SHARE = { 'chat':0.5, 'classification/extraction':0.8, 'summarisation':0.6, 'code generation':0.3, 'RAG/Q&A':0.5, 'agentic/multi-step':0.2 };
  if (typeof module !== 'undefined') module.exports = { MODELS, TASKS, EASY_SHARE };
  root.MeterlineModels = { MODELS, TASKS, EASY_SHARE };
})(typeof window !== 'undefined' ? window : globalThis);
