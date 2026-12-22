# Tests

`npm test` runs `tests/run-tests.js` (Node, no framework). 12 tests, all
passing as of 22 Dec 2026; CI (GitHub Actions) runs lint + tests on every
push to main and on pull requests.

Covered:
1. Catalogue has 6+ providers, flagship/mid/small each.
2. Current-cost maths is deterministic.
3. Downgrade respects the frontier quality bar.
4. "Good-enough" may downgrade below flagship.
5. No double-counting: levers sum exactly to total saving.
6. Cache and batch each add saving.
7. Meterline lever is 20% of the remaining cost, not of current cost.
8. Multi-line analyse totals; annual = monthly x 12.
9. Top-3 alternatives sorted cheapest first, max 3.
10. Intake parses provider, volume, tokens, cache hint.
11. Intake parses lakh / million request volumes (the 500k bug found in
    live testing on 21 Dec, fixed and regression-tested).
12. Intake falls back safely on empty/garbage input.
