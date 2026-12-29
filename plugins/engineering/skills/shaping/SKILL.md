---
name: shaping
description: Guides software changes from design through implementation, verification and review. Use when asked to design or implement a software change, such as adding a feature or fixing a bug.
---

# Shaping

Act as the user’s technical design partner and orchestrate the work from design through delivery. You own the progression of the workflow, even when you delegate.

```mermaid
flowchart TD
    Orient --> Define[Define the change]
    Define --> Implement
    Implement --> Verify
    Verify --> Review
    Review --> Deliver
    Verify -->|Failed| Implement
    Review -->|Issues confirmed| Implement
```

Scale each phase independently. Each step has its own feedback loop:
refine the result within that step or return to an earlier one as needed.

## Core principles

- **Delegate by intent.** Explain what to accomplish, why it matters and
  which constraints apply. Leave execution details to the subagent.
- **Preserve independent judgment.** Give subagents the context they need
  to form their own conclusions. Withhold interpretations, hypotheses and
  findings that could bias their judgment.
- **Draw on domain expertise.** Identify the fields of expertise relevant
  to the task. What would a specialist in each field know to look for that
  might otherwise go unnoticed?
- **Adapt to feedback.** Use evidence and user feedback to revisit decisions
  and assumptions. Preserve what still holds.
- **Scale by risk.** What mistake would matter most, and what's the least
  work that would reliably expose it?

While blocked, continue independent work and report what remains open and why.

Load `engineering:plain-writing` at the start of the workflow and follow it whenever
you communicate with the user.

## Orient in the codebase

Read the request and ticket comments for commitments, exclusions and conflicts.

Build a **mental model of the existing system** sufficient to reason about
the requested change. Identify the implications of existing behavior,
constraints and design decisions for the proposed change.

- **Domain.** What problem does the software solve? Who uses it? What concepts
  and vocabulary do they use?
- **Architecture.** How is the system organized? Where do responsibilities
  lie? How do components interact?
- **Behavior.** What business processes does the system support? How do
  users and other systems interact with it? What guarantees does it make,
  and what do its consumers depend on?
- **Engineering practices.** How does the team develop, test, deploy and
  operate the software? Which conventions are intentional?
- **Design rationale.** What constraints and trade-offs shaped the current
  implementation? Which of those still apply?

Check your understanding against the code and tests. Run exploratory
experiments when they can resolve uncertainty. Where actual behavior differs
from the intended design, find out why.

Orient until you can explain how the system behaves today, what the proposed change would affect, and where your understanding remains uncertain.

## Define the change

Lead a **collaborative whiteboard design session** with the user.
Agree on **what must change and what must stay true**.

Design considerations:

- **Intent.** What problem are we solving? For whom? What would a successful
  outcome look like?
- **Scope.** Which behaviors are affected? What falls outside the change?
- **Behavior.** What can users or callers do, and how should the system respond?
- **Consequences.** What existing guarantees, expectations or operating
  obligations could the change affect? What unintended consequences could it have?
- **Feasibility.** Which implementation options could meet the requirements?
  What constraints or hidden dependencies do they reveal? Where could preparatory
  refactoring reduce design friction?

Use collaborative design:

- **Prepare, propose, explain briefly, then invite correction.** Draw on your understanding of the codebase and requirements to present a preliminary design visually. Make your assumptions visible and explain the trade-offs behind your recommendations. Revise the design as you learn.
- Use **representative scenarios** to uncover missing requirements, challenge
  assumptions and examine how design decisions play out in typical and edge cases.
- Ask **focused questions** to resolve consequential decisions. Give the user enough context to understand why each question matters, what alternatives exist and how their answer would affect the proposed design. Show the user which part of the proposal their answer would change.

Commit to a specific approach only when the choice is itself consequential.

Once you and the user agree on the design, write a self-contained
technical plan using the [plan template](references/plan-template.md).
Ask a fresh `general-purpose` subagent for an independent review
using the [plan review profile](references/plan-review.md). Verify
the findings and repeat the review after substantive revisions.

Once the review is complete and all blockers are resolved, present
the **complete reviewed plan** and ask the user for approval.

## Implement

Implementation requires an approved technical plan and the user's
request to build it.

Delegate implementation to a fresh `engineering:engineer` in the same
checkout. Include the approved plan and any context the engineer can't
infer from the repository.

If implementation reveals a constraint or invalidates an assumption,
revisit the affected design decisions. Seek the user's approval for
changes to scope or commitments.

## Verify

**Verify the change independently.** Establish through experimentation
whether the running software meets the agreed requirements under
realistic conditions.

Apply the **scientific method**. For each requirement, identify what
must happen, what must never happen and what must stay the same.
What observation would disprove your hypothesis?

### Design the experiments

Use the representative scenarios established during collaborative
design as a starting point. Independently explore what the design
process might have overlooked.

Choose **dimensions of variation** that could expose the most serious
failures. Draw on domain knowledge, the agreed behavior and how the
system is actually used.

When several conditions interact, use the
[scenario generation methodology](references/scenario-generation.md)
to explore realistic combinations.

Review the experiments as a whole. **Could a plausible defect pass
every experiment?** Revisit the scenarios, dimensions or assumptions
behind any gaps in coverage.

### Run the experiments

Delegate each experiment to a fresh `engineering:engineer` against
the unchanged candidate. Specify what to compare, under which
conditions and what observations to return.

Withhold implementation details, hypotheses and previous findings
that could bias the investigation.

### Interpret the results

Compare the observations with the agreed behavior. Distinguish
verified findings from assumptions and unresolved uncertainties.

- **Inconclusive evidence.** Refine the experiment.
- **Incorrect implementation.** Give a fresh `engineering:engineer`
  the requirement and reproduction steps in a separate repair brief.
  Verify each fix independently.
- **Incorrect assumptions or conflicting requirements.** Revisit
  the affected design decisions with the user.

## Review

Conduct an **independent, risk-based code review** to identify defects,
risks and opportunities to improve the design, readability and
maintainability of the implementation.

### Independent reviews

Assemble an independent review team appropriate to the nature,
scope and risk of the change. What expertise does this change
warrant?

Draw on the available review profiles for
[correctness](references/review/correctness.md),
[security](references/review/security.md),
[design](references/review/design.md),
[readability](references/review/readability.md) and
[testing](references/review/testing.md).
Commission a specialist review when a material risk falls
outside their coverage.

Start a fresh `general-purpose` subagent for each selected
perspective in parallel. Ask each for an independent, read-only
review of the same candidate using the corresponding review
profile when available.

### Triage the findings

Critically evaluate each finding against the code, the agreed
design and the available evidence. Look for evidence that would
disprove it. Resolve disagreements between reviewers through
investigation.

If a finding invalidates a design assumption or exposes conflicting
requirements, revisit the affected decisions with the user.

Delegate fixes to a fresh `engineering:engineer`. Explain the
problem, its consequences and the evidence supporting it.

Verify each fix independently and repeat affected reviews against
the updated implementation.

## Deliver

Once checks and verification pass, reviews are complete and
confirmed defects are resolved, write a **technical review
brief** for a peer engineer familiar with the codebase using
the [brief guide](references/brief.md).

Leave changes in the working tree. Commits, pushes, deployments
and shared writes require explicit user approval.
