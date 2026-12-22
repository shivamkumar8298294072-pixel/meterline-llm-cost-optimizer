# Unit Economics

Cost to serve: the tool is static (GitHub Pages) and the intake parser is
rule-based, so marginal cost per analysis is effectively $0. There is no
per-visitor LLM spend in the shipped version. If an optional LLM intake
endpoint is added, visitor spend is capped at $5/day by design.

Value side: the tool shows savings from five levers; Meterline's own lever
is a flat 20% committed-use discount on the remaining spend. Worked
example from live testing (21 Dec): a 500k-request/month workload priced
at $4,500/month on a flagship model came down to about $160/month after
downgrade + caching + batch + routing + Meterline discount — the exact
figure depends on tokens and task mix, which is why the calculator is
deterministic and shows each lever separately.

Break-even logic: because serving cost is ~$0, any single converted
committed-use customer covers the tool's running cost; the real cost is
distribution time (see GTM.md), so v1 optimises for shareable results.
