# Build Log
## 2026-12-18 (Day 1)
- Done: repo created (public), static MVP scaffold, cost engine, English fallback parser, results+chart+top3, share link, lead placeholder, 11 node tests, CI workflow, doc skeletons.
- Assumptions: sample prices until verified; Meterline discount flat 20%; routing easy-share by task (assumption table in models.js).
- Blocked/next: verify real pricing, LLM intake endpoint + spend cap, lead backend + email, deploy, 3 real customer conversations (not yet done).

## 2026-12-19 (Day 2)
- Done: re-ran local checks — lint pass, 11/11 tests pass. Added/verified CI workflow (.github/workflows/ci.yml: checkout, Node 20, npm run lint, npm test on push to main and pull requests).
- Next: verify official pricing for all providers and update PRICING_SOURCES.md/MODEL_TIERS.md, deploy live URL, lead backend + email, LLM intake endpoint with spend cap, dynamic OG, 3 real customer conversations.

## 2026-12-20 (Day 3)
- Done: real pricing for OpenAI/Anthropic/Google Gemini in js/models.js (checked 2026-12-19), PRICING_SOURCES.md table with dates/notes, .nojekyll for GitHub Pages deploy, tests re-run.
- Deploy: GitHub Pages from main branch root -> https://shivamkumar8298294072-pixel.github.io/meterline-llm-cost-optimizer/
- Next: verify Mistral/DeepSeek/open-weight pricing (Day 4), lead backend + email, LLM intake endpoint with spend cap, dynamic OG, 3 real customer conversations.

## 2026-12-21 (Day 4)
- Done (prepared locally, shown to Shivam before upload): verified Mistral, DeepSeek and open-weight hosted (Together AI) pricing; no sample prices remain; removed the Day 1 sample-price banner from index.html; PRICING_SOURCES.md updated with peak/off-peak note.
- Honest limits: DeepSeek has only two API models, so mid/small are Flash peak vs off-peak; open-weight rows switched from Llama to Together's GLM/MiniMax card because no public Llama cache/batch rate is listed; a first cut with factor 1 failed the cache test, which is how this was caught.
- Next: Shivam approval, then commit/upload (Day 4 of 5); lead backend + email; 3 real customer conversations (Shivam talks to people himself); submit by 24 Dec 23:59 IST, not early.
