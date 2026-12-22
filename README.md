# Meterline LLM Cost Optimizer

Free, no-login tool for Meterline: describe your LLM workload in plain
English (or fill the form) and see your current monthly spend, the cheapest
model that meets your quality bar, and how much you save from each lever —
model downgrade, prompt caching, batch API, easy/hard routing, and
Meterline's flat 20% committed-use discount. Results come with a shareable
URL (email/company are stripped from the link).

- Live: https://shivamkumar8298294072-pixel.github.io/meterline-llm-cost-optimizer/
- Repo: https://github.com/shivamkumar8298294072-pixel/meterline-llm-cost-optimizer

## Run locally
Open `index.html` in a browser, or `npx serve .` — no build step, no keys.
Tests: `npm test` · Lint: `npm run lint`

## How it works
Static vanilla HTML/CSS/JS. `js/models.js` holds the verified price table
(6 providers x flagship/mid/small, see PRICING_SOURCES.md),
`js/cost-engine.js` is a deterministic calculator (same input, same
answer, no LLM in the maths), `js/intake.js` parses plain-English workload
descriptions with a rule-based parser that works with AI off, and
`js/app.js` wires the page, chart, top-3 alternatives and share link.

## Status (22 Dec 2026, Day 5)
Real verified pricing for all 18 models; no sample prices remain.
12/12 tests pass, CI on every push. Honest limits: the automatic lead-capture email
backend and the optional LLM intake endpoint are not wired yet — the
rule-based intake covers the demo, the report can be sent as a draft from
the visitor's own mail app, and no visitor data leaves the browser
unless they press Send.
See BUILD_LOG.md for the day-by-day record and assumptions.
