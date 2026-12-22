# Prompts / Intake

The shipped intake is rule-based (`js/intake.js`), so the tool works with
AI off and costs nothing per visitor. It parses, from one plain-English
sentence: provider/model hints, request volume (plain numbers, commas,
k / thousand / lakh / lac / million / crore / m), input/output tokens,
cache and batch hints, and task type (chat, classification/extraction,
summarisation, code generation, RAG/Q&A, agentic/multi-step). Empty or
garbage input falls back to safe defaults and says so.

Example inputs that parse correctly (covered by tests):
- "We run 500k requests a month on GPT flagship, 2000 input tokens..."
- "5 lakh chats monthly, mostly classification, answers can wait overnight"
  (batch hint)

If an LLM intake is added later, the contract stays the same: the model
only extracts the workload fields above as JSON; all money maths stays in
the deterministic cost engine. Any LLM call would be server-side only,
keys never in the client, visitor spend capped at $5/day. AI tools used
to build this project are disclosed in BUILD_LOG.md.
