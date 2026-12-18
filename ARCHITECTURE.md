# Architecture
Vanilla HTML/CSS/JS, no build step: fastest to ship, deploys anywhere static
(Vercel/Netlify), Lighthouse-friendly, Shivam's current skill set (HTML/CSS/JS).
TypeScript/React rejected for Day 1 speed; revisit if state grows.
- js/models.js — catalogue, 6 providers x flagship/mid/small (sample prices)
- js/cost-engine.js — deterministic math, lever order downgrade>cache>batch>routing>Meterline, no double-count
- js/intake.js — rule-based English parser fallback; LLM serverless endpoint TODO (key server-side, rate limit, daily spend cap)
- js/app.js — form persistence (localStorage), results, canvas chart, share link (?r=, email stripped), lead placeholder
TODO: /api/leads + /api/intake serverless, DB (Supabase/Neon), Resend email, dynamic OG.
