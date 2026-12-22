# Retro (draft — finalise before 24 Dec submission)

What worked:
- Building the deterministic cost engine first, with tests, meant every
  later change (real pricing, parser fix) was safe to make.
- Verifying prices provider by provider over Day 3-4 caught real traps:
  DeepSeek peak/off-peak halving, no public Llama cache/batch rate.
- Testing the live site like a user found the 500k -> 100,000 parser bug
  that unit tests had missed; the fix got a regression test.

What did not:
- Doc files stayed skeletons too long; filling them on Day 5 instead of
  writing a little each day created end-loaded work.
- Lead-capture email backend and optional LLM intake are still not wired;
  the rule-based intake covers the demo, but the funnel is incomplete.
- Customer conversations were left late; they need real people's time and
  cannot be rushed or invented.

Next time: one doc updated per day alongside code, customer outreach on
Day 1, and a live-site user test after every deploy.
