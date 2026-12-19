# Build Log
## 2026-12-18 (Day 1)
- Done: repo created (public), static MVP scaffold, cost engine, English fallback parser, results+chart+top3, share link, lead placeholder, 11 node tests, CI workflow, doc skeletons.
- Assumptions: sample prices until verified; Meterline discount flat 20%; routing easy-share by task (assumption table in models.js).
- Blocked/next: verify real pricing, LLM intake endpoint + spend cap, lead backend + email, deploy, 3 real customer conversations (not yet done).

## 2026-12-19 (Day 2)
- Done: re-ran local checks — lint pass, 11/11 tests pass. Added/verified CI workflow (.github/workflows/ci.yml: checkout, Node 20, npm run lint, npm test on push to main and pull requests).
- Next: verify official pricing for all providers and update PRICING_SOURCES.md/MODEL_TIERS.md, deploy live URL, lead backend + email, LLM intake endpoint with spend cap, dynamic OG, 3 real customer conversations.
