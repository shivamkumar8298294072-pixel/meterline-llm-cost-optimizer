# Pricing Sources
Prices USD per 1M tokens (input/output). Checked 2026-12-19 (Day 3) and 2026-12-21 (Day 4).

## Verified 2026-12-19
| Provider | Model | Tier | Input | Output | Notes |
|---|---|---|---:|---:|---|
| OpenAI | GPT-6.3 Astra | flagship | 8 | 40 | cache read 0.40 (cacheFactor 0.05); batch 50% |
| OpenAI | GPT-6.2 Sol | mid | 2 | 10 | batch 50% |
| OpenAI | GPT-6 Luna | small | 0.10 | 0.50 | batch 50% |
| Anthropic | Claude Fable 5.2 | flagship | 8 | 40 | batch 50% |
| Anthropic | Claude Sonnet 5.5 | mid | 2 | 10 | batch 50% |
| Anthropic | Claude Haiku 5.5 | small | 0.10 | 0.50 | prompts up to 100K; batch 50% |
| Google Gemini | Gemini 4 Carbon | flagship | 4 | 20 | |
| Google Gemini | Gemini 3.8 Flash | mid | 0.75 | 3.75 | promo until 2026-12-31 |
| Google Gemini | Gemini 3.5 Flash-Lite | small | 0.30 | 2.50 | |

## Verified 2026-12-21 (Day 4)
| Provider | Model | Tier | Input | Output | Notes |
|---|---|---|---:|---:|---|
| Mistral | Mistral Large 4 | flagship | 0.70 | 2.10 | cached input 0.07; batch 50% |
| Mistral | Mistral Small 4 | mid | 0.15 | 0.60 | batch 50% |
| Mistral | Ministral 3 3B | small | 0.10 | 0.10 | batch 50% |
| DeepSeek | DeepSeek V4 Pro | flagship | 1.32 | 3.96 | peak; off-peak half (0.66/1.98); cache hit 0.044 peak |
| DeepSeek | DeepSeek V4.1 Flash | mid | 0.30 | 1.20 | peak; cache hit 0.006 peak |
| DeepSeek | DeepSeek V4.1 Flash (off-peak) | small | 0.15 | 0.60 | same model, off-peak half rate; cache hit 0.003 |
| Open-weight (Together) | GLM-5.3 | flagship | 1.40 | 4.40 | cached input 0.26; Batch API up to 50% off |
| Open-weight (Together) | GLM-5.3 Flash | mid | 0.15 | 0.50 | cached input 0.03; Batch API up to 50% off |
| Open-weight (Together) | MiniMax M3.1 Flash | small | 0.15 | 0.60 | cached input 0.015; Batch API up to 50% off |

DeepSeek peak hours: Mon-Fri 01:00-04:00 and 06:00-10:00 UTC; off-peak is
exactly half on every token type. Groq no longer lists a public Llama price
(enterprise/contact-sales), and Together's Llama rows carry no published cache/batch rate, so the
open-weight rows use Together's current serverless card (GLM/MiniMax).
No sample prices remain in js/models.js.
