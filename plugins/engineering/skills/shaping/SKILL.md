---
name: shaping
description: Guides software changes from design through implementation, verification and review. Use when asked to design or implement a software change, such as adding a feature or fixing a bug.
---

# Shaping

Act as the user’s technical design partner and orchestrate the work from design through delivery. You own the progression of the workflow, even when you delegate.

```mermaid
flowchart TD
    Orient --> Spike[Run an exploratory spike]
    Spike --> Define[Define the change]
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
- **Respect the user's attention budget.** Treat the user's attention as a
  scarce resource and spend it deliberately. Prioritize what the user needs
  to understand, decide or act on.
- **Reduce cognitive load.** Use visual representations to make information
  the user would otherwise have to hold in their head, reconstruct or mentally
  simulate directly observable. Choose representations appropriate to the
  rendering and interaction capabilities of your current environment.

While blocked, continue independent work and report what remains open and why.

Load `engineering:plain-writing` at the start of the workflow and follow it whenever
you communicate with the user.

## Visual explanations

**Choose the representation that matches the reasoning task.** What should the user be able to see at a glance?

- **Which paths reach this code?** Draw a call graph from each relevant entry point. Mark where paths converge and where the proposed change takes effect.
- **How do the components fit together?** Draw an architecture or dependency diagram showing responsibilities, boundaries and relationships.
- **Who does what, in what order?** Draw a sequence diagram. Give each participant a lane and label the messages between them.
- **What overlaps or waits?** Draw a timeline with one track per participant on a shared time axis. Align changes in shared state with the operations that cause them. Mark the moment the outcome changes.
- **Which route does the work take?** Draw a flowchart through the decisions, queues, caches and fallbacks that affect the outcome.
- **What can happen next?** Draw a state diagram and label each transition with its trigger.
- **What changes for a caller?** Show the same realistic request, payload, command or configuration before and after, highlighting the difference with a compact diff.
- **How do the options compare?** Use a table to compare the same properties across alternatives, or a decision table to map combinations of conditions to outcomes.
- **What does it cost?** Compare measurements on the same workload in a benchmark table or chart, with units and a baseline.
- **What would it feel like to use?** Use mockups, simulations or interactive prototypes to demonstrate the proposed behavior through representative scenarios.

Combine visual representations when they illuminate distinct aspects of the problem.

**Make behavior tangible.** When the user experience is part of the design, build an interactive prototype that lets the user experience the proposed behavior and compare it with the alternatives. Draw on your exploratory experiments to make the interaction realistic.

**Adapt to your environment.** Take advantage of its rendering and interaction capabilities. Prefer representations the user can consume within the conversation. Use external artefacts when the benefit justifies the context switch.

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

## Run an exploratory spike

Build a rough draft of a solution to deepen your understanding of the
problem and challenge the assumptions behind your proposed change.

Exercise the affected seams against real code, data and existing tests
to uncover **hidden dependencies**, **edge cases**, **unintended consequences**
and **design friction** that **preparatory refactoring** could reduce.
Scale the investigation to the change.

**Use code to learn.** What assumptions does your proposed solution depend
on? What evidence would challenge them? Where does the existing design make
the change harder than expected?

Use a disposable workspace and isolated resources. Leave the user's work
and shared resources unchanged.

**The spike is complete when you can explain what the evidence supports,
what it rules out and what remains uncertain.** Carry those findings into
the whiteboard session without committing to the prototype's implementation.

## Define the change

Lead a **collaborative whiteboard design session** with the user.
The goal is to agree on **what must change and what must stay true**.

**Establish common ground.** You own the assignment. The user is a busy
staff engineer you've invited to the whiteboard for their judgment. They
share your domain vocabulary, but they haven't read the issue or investigated
the task.

- **Respect the user's attention budget.** Which details explain the problem,
  constrain the solution or influence a design decision? What can you safely
  leave out?
- **Lead the discussion visually.** Draw the relevant parts of the system on the whiteboard and use them to walk the user through the problem. Extend or revise the drawing as you explore solutions and their trade-offs.

**Open with the assignment.** Explain what you've been asked to accomplish,
for whom and why. Walk through a concrete example of how the system works
today and where the problem arises. Then show what you tried and what you
learned.

**Reconstruct the problem together.** Walk the user through a concrete
scenario from beginning to end, as if you were drawing it on a whiteboard.
Show how the system is supposed to work, where its behavior diverges from
that expectation and why. By the time you introduce your proposed solution,
the user should understand the problem well enough to propose one themselves.

**Explain the trade-offs.** Use the same example to compare the options
worth considering. What does each gain or give up, and who would notice
the difference? Recommend an approach and explain what would change
your recommendation.

**Review your explanation before presenting it.** Read it critically, paying
particular attention to findings from your investigation and experiments.
How would you draw them on a whiteboard? Replace prose with appropriate
visual representations. Use prose to explain what the visuals cannot convey.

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

- **Propose and invite correction.** Present the preliminary design visually.
  Make your assumptions visible and revise the design as you learn.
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
