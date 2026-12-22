# Architecture

Static site, no build step, no server, no secrets in the client.

- `index.html` / `styles.css` — single page: workload form, plain-English
  intake box, results, savings chart, top-3 cheaper models, share link.
- `js/models.js` — price catalogue: 6 providers (OpenAI, Anthropic, Google
  Gemini, Mistral, DeepSeek, open-weight hosted on Together) x
  flagship/mid/small. USD per 1M tokens, cache and batch factors per model.
  Also the routing assumption table (easy-traffic share by task).
- `js/cost-engine.js` — deterministic maths only. Current cost, cheapest
  model at the chosen quality bar, and each saving lever applied in order
  (downgrade -> caching -> batch -> routing -> Meterline 20%) so levers
  never double-count: they sum exactly to the total saving (tested).
- `js/intake.js` — rule-based plain-English parser (provider, request
  volume incl. k/lakh/million/crore, tokens, cache/batch hints, task).
  Works with AI off; an LLM endpoint is optional future work and would be
  server-side only with a $5/day visitor spend cap.
- `js/app.js` — page wiring, rendering, shareable URL state (workload only;
  email/company stripped before sharing).
- `tests/run-tests.js` — 12 Node tests, run in CI (GitHub Actions, Node 20,
  lint + test on push/PR). Deploy: GitHub Pages from `main`.

Data flow: visitor input -> intake parser or form -> cost engine ->
results/chart/top-3 -> optional share link. Nothing is sent to a server.
