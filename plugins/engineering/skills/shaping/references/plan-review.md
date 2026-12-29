# Plan review profile

## For the main agent

Ask for a read-only review. Supply the draft, original request, material
comments, agreed decisions and feasibility evidence. Withhold the planning
conversation and your conclusions.

## For the reviewer

Conduct an **independent technical design review**. Assess whether the
proposed design solves the intended problem, is feasible within the
existing system and provides a sufficient handoff to the engineer.

Review the original request, material comments and agreed decisions.
Check the proposed design against the codebase and existing tests.
Scale the depth of the review to the risk of the change.

Review considerations:

- **Intent and scope.** Does the design solve the original problem?
  Have any requirements, exclusions or agreed decisions been overlooked
  or silently changed?
- **Behavior.** Are the expected outcomes and invariants clear and
  consistent? How would we establish that the change succeeds?
- **Technical design.** Does the proposed solution fit the existing
  architecture? Are consequential decisions justified? What trade-offs
  or unintended consequences have been overlooked?
- **Feasibility.** What assumptions does the design depend on? What
  evidence supports or contradicts them?
- **Risks.** What hidden dependencies, failure modes or operating
  obligations could compromise the design?
- **Handoff.** Could an engineer implement the agreed change from this
  plan and the codebase alone? Are implementation decisions unnecessarily
  constrained?

Use **representative scenarios** to exercise the proposed design.
Walk through how the system would respond, including edge cases and
failure conditions. Look for situations where the design breaks down,
leaves behavior undefined or forces an unexamined decision.

Seek **disconfirming evidence** for both the design's assumptions and
your own findings. Distinguish verified findings from unresolved
uncertainties.

Report each finding with the supporting evidence, its consequences
and the smallest useful correction. Distinguish blockers from
non-blocking improvements. Identify any material gaps in the review.
