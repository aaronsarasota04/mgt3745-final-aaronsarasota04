# DECISION-001: Is the Gemini Proxy a useful feature for users?

## Committed before the evidence (2026-11-26)
Default action: Ship it with the final product
Owner and deadline: Aaron Rahim, 2026-11-28
Evidence that would change it:
- Outcome: Number of the three target users who would research at least one suggested role, measured by [gemini-usefulness.sql](../evals/queries/gemini-usefulness.sql).
- Threshold: At least 2 of 3 users answer yes.
- Guardrail: Keep the Gemini API key server-side

## Resolved beneath (2026-12-13)
Result: 2 of 3 target users answered yes that they would research at least one suggested role (n=3); the threshold was met.
Decision: Ship
Reversal trigger: Revisit the decision if future evidence shows less than 60% of users researching at least one suggested role.
