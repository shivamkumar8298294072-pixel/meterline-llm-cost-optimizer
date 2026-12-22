# Model Tiers

Each provider has three tiers. Quality bar decides how far a downgrade may
go: "frontier" keeps flagship-class models only, "good-enough" allows
mid/small where the task allows.

| Provider | Flagship | Mid | Small |
|---|---|---|---|
| OpenAI | GPT-6.3 Astra ($8/$40) | GPT-6.2 Sol ($2/$10) | GPT-6 Luna ($0.10/$0.50) |
| Anthropic | Claude Fable 5.2 ($8/$40) | Claude Sonnet 5.5 ($2/$10) | Claude Haiku 5.5 ($0.10/$0.50) |
| Google Gemini | Gemini 4 Carbon ($4/$20) | Gemini 3.8 Flash ($0.75/$3.75) | Gemini 3.5 Flash-Lite ($0.30/$2.50) |
| Mistral | Mistral Large 4 ($0.70/$2.10) | Mistral Small 4 ($0.15/$0.60) | Ministral 3 3B ($0.10/$0.10) |
| DeepSeek | V4 Pro peak ($1.32/$3.96) | V4.1 Flash peak ($0.30/$1.20) | V4.1 Flash off-peak ($0.15/$0.60) |
| Open-weight (Together) | GLM-5.3 ($1.40/$4.40) | GLM-5.3 Flash ($0.15/$0.50) | MiniMax M3.1 Flash ($0.15/$0.60) |

Prices USD per 1M input/output tokens, verified 19-21 Dec 2026 — sources,
cache/batch factors and caveats in PRICING_SOURCES.md. DeepSeek has only
two API models, so its mid/small rows are Flash peak vs off-peak (off-peak
is exactly half). Open-weight rows use Together's serverless card because
no public Llama cache/batch rate is listed.

Routing assumption (easy-traffic share by task, in js/models.js):
classification/extraction 80%, summarisation 60%, chat 50%, RAG/Q&A 50%,
code generation 30%, agentic/multi-step 20%. These are stated assumptions
to tune with real customer data, not measured values.
