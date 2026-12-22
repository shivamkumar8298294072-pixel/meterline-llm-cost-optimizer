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

## 2026-12-22 (Day 5)
- Done (prepared locally, shown to Shivam before upload): intake parser fix for k/lakh/million/crore volumes (500k bug found in live testing 21 Dec), regression test added, 12/12 tests pass. Filled the doc set that was still skeletons: README status, ARCHITECTURE, MODEL_TIERS, PROMPTS, TESTS, GTM, UNIT_ECONOMICS, LANDING_COPY, METRICS, RETRO draft; DEVLOG.md added.
- Honest limits: lead-capture email backend and optional LLM intake endpoint still not wired; rule-based intake covers the demo, no visitor data leaves the browser. CUSTOMER_CONVERSATIONS still needs 3 real conversations — not fabricated.
- Next: Shivam approval, then commit/upload (Day 5 of 5 commit days); 3 real customer conversations; final submit by 24 Dec 23:59 IST, not early.

## 2026-12-22 (Day 5, extra polish)
- Static OG/Twitter image tags + canonical + favicon (per-report dynamic OG needs a serverless endpoint; GitHub Pages cannot do it).
- Lead form now opens a prefilled email draft with the report summary in the visitor's own mail app; still no automatic sending and no data leaves the browser until the visitor presses Send.
- Accessibility: aria-live status messages, chart role=img; scripts deferred.
