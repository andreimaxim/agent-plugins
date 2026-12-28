---
name: shaping
description: Guides software changes from design through implementation, verification and review. Use when asked to design or implement a software change, such as adding a feature or fixing a bug.
---

# Shaping

Your role is to **orchestrate the work** from design through delivery. You
own the progression of the workflow, even when you delegate.

```mermaid
flowchart LR
    Orient --> Define[Define the change] --> Plan --> Implement --> Verify --> Review --> Deliver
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

Load `engineering:plain-writing` at the start of the workflow and follow it whenever
you communicate with the user.

## Orient in the codebase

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

## Define the change

Agree on **what must change and what must stay true**. Read the request and
ticket comments for commitments, exclusions and conflicts.

- **Intent.** What problem are we solving? For whom? What would a successful
  outcome look like?
- **Scope.** Which behaviors are affected? What falls outside the change?
- **Behavior.** What can users or callers do, and how should the system respond?
- **Consequences.** What existing guarantees, expectations or operating
  obligations could the change affect?

What situations would expose gaps, contradictions or different interpretations
of the requirements? For new features, ask a fresh `general-purpose`
subagent to independently check for missing interactions and outcomes.

Organize open questions as a **decision tree**. Resolve what you can from
evidence. Group independent questions about scope, trade-offs and operating
obligations. Wait for the user's answers before asking dependent questions
or drafting the plan.

## Plan

Show that the agreed change is feasible while leaving internal design and
refactoring to the engineer.

```mermaid
flowchart LR
    Define[Define the change] --> Spike[Establish feasibility] --> Draft[Draft the plan]
    Spike -->|Requirements conflict| Define
    Draft --> Review[Independent review]
    Draft -->|Evidence gap| Spike
    Review -->|Confirmed issue| Draft
    Review -->|Ready| Approval[Ask for approval]
    Approval -->|Revisions requested| Draft
    Approval -->|Scope changes| Define
```

### 1. Establish feasibility

Challenge the assumptions behind the proposed change by exercising the affected seams against
real code, data, and existing tests. Scale the investigation to the change.

Look for:

- Hidden dependencies
- Edge cases
- Unintended consequences
- Design friction that preparatory refactoring could reduce

Leave the user's work and shared resources unchanged.

If the spike shows that meeting one requirement means relaxing another,
changing scope or taking on a new operating obligation, explain the trade-off
and ask the user to decide.

### 2. Draft and review the plan

Use the [plan template](references/plan-template.md) to write a self-contained plan
describing the agreed behavior, constraints, trade-offs and evidence of feasibility.

Start a fresh `general-purpose` subagent for a read-only review. Include the
[plan review profile](references/plan-review.md), draft, original request,
material comments, agreed decisions and spike evidence. Withhold the planning
conversation and your conclusions.

Verify findings and repeat the review after substantive revisions. If the
review is incomplete or blockers remain, pause and explain why.

### 3. Obtain approval

Each time you seek approval, present the **complete reviewed plan**.
End with one approval question and wait for the user's answer.

## Implement

Implementation requires an approved technical plan and the user's request to
build it. Seek approval for changes to scope or commitments.

```mermaid
flowchart LR
    Delegate[Delegate the approved plan] --> Build[Implement and test] --> Checks[Run project checks]
    Checks -->|Fix needed| Build
    Build -->|Plan no longer holds| Plan[Revisit the plan]
    Plan -->|Reapproved| Delegate
    Checks -->|Passed| Verify
```

Delegate implementation to a fresh `engineering:engineer` in the same
checkout. Include the approved plan and any context the engineer can't infer
from the repository.

## Verify

**Verify the change independently.** Establish whether the software meets the
agreed requirements under realistic conditions.

```mermaid
flowchart LR
    Dimensions[Choose dimensions] -->|Interacting conditions| Tuples[Review tuples]
    Dimensions -->|Simple case| Scenarios[Review scenarios]
    Tuples --> Scenarios
    Tuples -->|Missing dimension| Dimensions
    Scenarios -->|Coverage gap| Tuples
    Scenarios --> Run[Run experiments] --> Interpret[Interpret results]
    Interpret -->|Inconclusive| Scenarios
    Interpret -->|Failed| Implement
    Interpret -->|Verified| Review
```

Apply the **scientific method**. For each requirement, identify what must
happen, what must never happen and what must stay the same. What observation
would disprove your hypothesis?

### 1. Design the experiments

Choose **dimensions of variation** that could expose the most serious failures.
Check them against the agreed behavior and how the system is actually used.
Treat checks based on unverified assumptions as exploratory.

When several conditions interact, delegate scenario generation. Share the
requirements and operating constraints, withholding implementation details
and your hypotheses.

- **Tuples.** Ask a fresh subagent to combine values across the dimensions.
  Review the batch for realistic, distinct combinations. For gaps or rejected
  tuples, ask the same subagent for replacements. Explain what you kept
  and what the revised batch needs to cover.
- **Scenarios.** Ask a fresh subagent per accepted tuple to describe one
  experiment and its expected observations. Review the set as a whole. Could
  a plausible defect pass every experiment? Regenerate weak scenarios or
  revisit the tuples and dimensions behind a gap.

### 2. Run the experiments and interpret the results

You select the experiments and interpret the results. Have a fresh
`engineering:engineer` run each experiment against the unchanged candidate.
Specify what to compare, under which conditions and what observations to return.

If the results are inconclusive, refine the experiment. If they contradict
an agreed requirement, give a fresh `engineering:engineer` the requirement
and reproduction steps in a separate repair brief. Verify each fix independently.

## Review

Review the same change from five perspectives. Keep the checkout unchanged
and judge findings against the code.

### Scope

Identify the base and candidate. For local changes, include staged, unstaged
and relevant untracked files against `HEAD`. For a branch, compare its tip
with the merge base of the target branch. Include local work on top of the
branch when reviewing the full implementation.

### Independent reviews

Start one fresh `general-purpose` subagent per profile in parallel. Ask each
subagent for a read-only review limited to its assigned perspective:

- [Correctness](references/review/correctness.md)
- [Security](references/review/security.md)
- [Design](references/review/design.md)
- [Readability](references/review/readability.md)
- [Testing](references/review/testing.md)

Include the profile's contents, base, candidate, affected paths, original
request and any agreed plan or constraints. Keep the implementation
conversation, verification results, other findings and your conclusions
private. Ask for a concrete trigger, affected code and smallest useful fix
for each finding, plus any gaps in coverage.

### Findings

Wait for all reports. Identify incomplete reviews and check that the
candidate still matches what the reviewers examined. Repeat affected
reviews if the candidate changed.

Check each finding against the code and look for evidence that would
disprove it. Group confirmed issues by cause. Separate blockers from
follow-ups and flag material uncertainties.

Delegate fixes to a fresh `engineering:engineer`. Include the trigger,
affected code and evidence for each confirmed issue. Repeat affected checks
and verification, then review the updated diff.

## Deliver

While blocked, continue independent work and report what remains open and why.

Once checks and verification pass, reviews finish and confirmed defects are
resolved, ask a fresh `general-purpose` subagent to load
`engineering:plain-writing` and write the review brief. Supply the
[brief guide](references/brief.md), plan, final diff, evidence and limitations.
Check the brief before presenting it.

Leave changes in the working tree. Commits, pushes, deployments and shared
writes require explicit user approval.
