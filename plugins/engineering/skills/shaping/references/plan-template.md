# Technical plan

Write a self-contained technical plan for the people reviewing the proposed
change and the engineer responsible for implementing it.

Capture the agreed design and the reasoning behind it. Include implementation
details only when they explain a constraint, establish feasibility or express
a consequential decision. Leave other implementation decisions to the engineer.

Use the representation that communicates each idea most clearly. Avoid
repeating information across prose, tables and diagrams.

```markdown
## Goal

<!-- What problem are we solving, for whom and why? What would observable
success look like? -->

## Behavior

<!-- Describe what must change and what must stay true in the language
of the domain and its callers. Use representative scenarios to illustrate
business rules, interactions and outcomes, including relevant edge cases. -->

## Technical design

<!-- Describe how the proposed solution fits into the existing system.
Explain the consequential design decisions, the alternatives considered
and the trade-offs behind them.

Establish feasibility with evidence from the codebase, existing tests
and exploratory experiments. Distinguish verified findings from
assumptions that remain untested. -->

## Constraints and risks

<!-- Identify invariants, failure modes, operating obligations, deployment
prerequisites and explicit exclusions. Explain how the design addresses
the significant risks and what remains uncertain.

Omit this section when nothing substantive applies. -->
```
