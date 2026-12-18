# Prompts
Day 1: no LLM call yet — rule-based fallback parser (js/intake.js).
Planned LLM intake prompt (serverless, JSON-schema validated):
"Extract workload fields {modelId, requests, inputTokens, outputTokens, task,
quality, prefixShare, batchShare} from the user text. Return JSON only.
Use null for unknown fields. Never invent numbers."
Fallback: timeout/invalid JSON -> manual form with clear message (already built).
