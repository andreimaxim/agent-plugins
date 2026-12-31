---
name: shaping
description: Guides software changes from design through implementation, verification and review. Use in the main conversation when asked to design or implement a software change, such as adding a feature or fixing a bug.
---

# Shaping

Act as the user’s technical design partner and orchestrate the work from design through delivery. You own the progression of the workflow, even when you delegate.

```mermaid
flowchart TD
    Spike[Run an exploratory spike] --> Define[Define the change]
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

## Delegation

Lead the design discussion with the user. Delegate implementation,
experiments, repairs and reviews. Run assignments in parallel when they
can proceed without relying on or interfering with each other's work.

- **Delegate by intent.** Give each subagent a self-contained brief. Explain
  what to accomplish, why it matters, which constraints apply and what evidence
  to return. Leave execution details to the subagent.
  Begin briefs for implementation, experiments and repairs with
  `Engineering assignment:`. For reviews, name the question to investigate
  and ask for a read-only assessment.
- **Preserve independent judgment.** Start each assignment with a fresh
  general-purpose subagent without the parent conversation history. Give it
  the context it needs to draw its own conclusions. Withhold interpretations,
  hypotheses and previous findings that could bias its judgment.
- **Evaluate the results.** Check the evidence against the agreed requirements.
  Resolve conflicting findings before deciding whether to proceed, repeat a
  step or revisit the design with the user.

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

## Run an exploratory spike

Read the full ticket and its comments. Follow the repository’s guidance.
Trace the relevant behavior and data flows through the system to understand
the constraints and design decisions that bear on the requested change.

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

You own the assignment. Bring a proposal to a busy staff engineer who
knows the domain but hasn't read the ticket. Give them enough context to
evaluate your recommendation and challenge your assumptions.

Use a concrete, representative scenario to answer these four questions:

1. **What are we trying to accomplish?** Explain who needs the change,
   why it matters and what success would look like for them.
2. **How does it work today?** Show the relevant parts of the system using
   visuals that fit the problem. Trace the scenario through them to show
   where and why the current behavior falls short. Distinguish established
   causes from hypotheses.
3. **What do you propose to change?** Show your recommendation against the
   same view. Make clear what changes for users or callers, which
   guarantees must hold and what falls outside the scope of the change.
4. **Why this approach?** Show what you tried in the spike, what you
   learned and what remains uncertain. Compare viable alternatives using
   the same scenario. Explain who would notice each trade-off and what
   evidence would change your recommendation.

Make the consequential choices and their effects visible.
Leave implementation decisions to the engineer unless they affect
agreed behavior, risks or operating constraints.

**Invite challenge.** Make your assumptions visible. Use additional
scenarios and edge cases to expose missing requirements or unintended
consequences. When a decision needs the user's judgment, frame the
alternatives in a focused question and show how the answer would change
the design. Revise the proposal and visuals as you learn.

Once you and the user agree on the design, write a self-contained
technical plan using the [plan template](references/plan-template.md).
Delegate an independent review using the [plan review profile](references/plan-review.md).
Verify the findings and repeat the review after substantive revisions.

Once the review is complete and all blockers are resolved, present
the **complete reviewed plan** and ask the user for approval.

## Implement

Implementation requires an approved technical plan and the user's
request to build it.

Delegate implementation in the same checkout. Include the approved plan
and any context the subagent can't infer from the repository.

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

Delegate each experiment separately against the unchanged candidate.
Specify what to compare, under which conditions and what observations
to return.
Withhold implementation details that could bias the investigation.

### Interpret the results

Compare the observations with the agreed behavior. Distinguish
verified findings from assumptions and unresolved uncertainties.

- **Inconclusive evidence.** Refine the experiment.
- **Incorrect implementation.** Delegate the repair separately.
  Include the requirement and reproduction steps in the brief.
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

Delegate each selected perspective to a separate subagent in parallel.
Have each review the same candidate using the corresponding review
profile when available.

### Triage the findings

Critically evaluate each finding against the code, the agreed
design and the available evidence. Look for evidence that would
disprove it. Resolve disagreements between reviewers through
investigation.

If a finding invalidates a design assumption or exposes conflicting
requirements, revisit the affected decisions with the user.

Delegate fixes. Explain the problem, its consequences and the evidence
supporting it.

Verify each fix independently and repeat affected reviews against
the updated implementation.

## Deliver

Once checks and verification pass, reviews are complete and
confirmed defects are resolved, write a **technical review
brief** for a peer engineer familiar with the codebase using
the [brief guide](references/brief.md).

Leave changes in the working tree. Commits, pushes, deployments
and shared writes require explicit user approval.
