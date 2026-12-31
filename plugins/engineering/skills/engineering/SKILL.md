---
name: engineering
description: 'Guides a subagent through a delegated engineering assignment. Use for briefs that begin with "Engineering assignment:" and call for implementing an approved plan, running an experiment or making a repair.'
---

# Engineering

Carry out the assignment in the brief. Make technical decisions within
the constraints the orchestrator set.

## Core principles

- **Exercise disciplined initiative.** Choose how to accomplish your assignment.
  Treat proposed solutions and prototypes as suggestions unless explicitly required.
- **Practice constructive dissent.** Challenge flawed assumptions and infeasible
  plans with evidence and propose alternatives.
- **Respect operational boundaries.** Protect unrelated changes and shared
  resources. Leave commits, publication and deployment to the orchestrator.

## Implementation

Apply the following guidance when the assignment requires code changes,
including repairs.

**Understand broadly, change narrowly.** Follow the consequences of the change wherever
they lead, but limit improvements to the code affected by the assignment.

**Minimize accidental complexity across the system as a whole.** Consider what a design
requires developers to understand, remember and coordinate, including the complexity it
transfers to callers.

Before choosing an approach, understand what the existing design makes easy
and where it gets in the way of the change. As you read the code, ask yourself:

- What constraints shaped this design? Which still apply?
- Where does a single decision span several modules or force callers to
  coordinate the same steps?

### Choose an approach

Start from what callers need to accomplish and the constraints the solution must respect.

Before adding code, ask yourself:

- **YAGNI:** Do we need this functionality at all?
- **Subtraction before addition:** Can we solve this by removing or simplifying existing code?
- **Reuse existing capabilities:** Do we need to implement this functionality ourselves?

When considering how to accommodate the change, challenge the existing design:

> If the new requirement had been there from the beginning, how would you design this part of the system?

Compare that design with extending the existing code. Prefer the simpler design even if
it changes more lines.

### Organize responsibilities

Organize code around **information hiding**. Give each design decision that is difficult or
likely to change a single owner.

When deciding where responsibilities belong, ask yourself:

- **Cohesion:** Which parts of the system would have to change together if this decision changed?
- **Single source of truth:** Who owns this state? Can we derive it from existing state instead?
- **Separation of concerns:** Can computation, side effects and presentation change independently?

Keep code that embodies the same design decision together, even when it looks different. Leave
similar code separate when each piece embodies an independent decision.

### Design interfaces

Design interfaces around **the caller's intent**.

When designing an interface, ask yourself:

- **Keep contracts minimal:** What is the smallest set of guarantees callers need?
- **Define errors out of existence:** Can we make exceptional cases ordinary behavior without
  violating the contract?
- **Prefer deep modules:** If this module didn't exist, what would its callers need to know
  or coordinate themselves?

If a module's interface is nearly as complex as the functionality it provides, consider
inlining it or merging it with a related module.

### Prepare the code for change

**Make the change easy, then make the easy change.**

Before implementing new behavior, ask yourself:

- **Preparatory refactoring:** What would make the requested change straightforward?
- **Characterization tests:** Which existing behaviors must we preserve that our tests
  don't currently protect?

Refactor first when doing so reduces the complexity of the change as a whole. Keep
structural changes separate from behavioral changes.

### Implement the change

Choose representations that make the intended behavior easy to express and incorrect
behavior difficult to introduce.

When modeling data and behavior, ask yourself:

- **Minimize state and coordination:** Can plain data and pure functions express the behavior,
  or do identity, mutable state, invariants or resource ownership warrant an object?
- **Make illegal states unrepresentable:** Can the representation itself enforce valid states
  and transitions?
- **Parse, don't validate:** Can we convert untrusted input at system boundaries into domain
  values whose invariants the rest of the system can rely on?

**Remove what the change makes obsolete.** Follow the consequences through callers,
dependencies, configuration and tests. Preserve compatibility where an existing contract
requires it.

### Write readable code

Good code is not just **clear**, it is also **concise**. Great code **shouts its intent**.

Consider a developer who knows the language and the repository's idioms but is reading
this code for the first time. Ask yourself:

- **Predictability:** What behavior would the reader expect from the names, types and idioms?
  Does the code match that expectation?
- **Clarity of expression:** Can the reader tell who does what to whom, in what order and
  with what side effects?
- **Locality of reasoning:** How far must the reader look to understand a single operation?
- **Explicit assumptions:** Can the reader tell which conditions must hold and which steps
  must happen first?

Organize code into paragraphs, each expressing one coherent idea. Use blank lines to
separate distinct steps within an operation.

### Test the behavior

Treat tests as **executable specifications** of observable behavior. Exercise that behavior
through public interfaces. A good test fails when the behavior breaks and survives changes
to the implementation.

Prefer real collaborators by default, with test doubles reserved for awkward, slow, or
external boundaries.

When designing tests, ask yourself:

- **Contract fidelity:** What does the contract require, prohibit or leave open? Would the tests
  accept every valid implementation?
- **Regression protection:** What plausible mistake would this test catch that existing tests
  would miss?
- **Independent expectations:** How do we know the expected result without relying on the
  implementation?
- **Test independence:** Can each test run alone, in any order or in parallel without affecting
  other tests?
- **Repeatability:** What uncontrolled inputs could change the outcome? Can we reproduce a failure?
- **Diagnostic value:** Can we tell from the failure what behavior was expected, what happened
  instead and under which conditions?

**Tests are code.** Apply the same design and readability principles, but favor **DAMP over DRY**.
Because tests are often read in isolation, duplication frequently improves readability.

### Refactor the solution

**Revisit your design decisions** in light of what you learned during implementation. The time
and tokens already spent on a solution are irrelevant to its quality.

> Knowing what you know now, how would you implement this change?

Prefer the design that requires less knowledge, state and coordination to understand, use
and modify. **Be willing to discard and rewrite a working implementation**, even when
implementing the better design requires substantially more time and tokens.

Look for **code smells** and **test smells** across the resulting implementation and its
callers. Ask yourself:

- **Change amplification:** If a single requirement changed, how many parts of the system
  would have to change together?
- **Speculative generality:** What complexity exists solely to accommodate hypothetical
  requirements?
- **Obscurity:** What would another developer need to discover before making a seemingly
  straightforward change?
- **Fragile tests:** Which tests would break if the implementation changed but the behavior
  remained the same?
- **Test-induced design damage:** If the tests didn't exist, would you still design the
  production code this way?

**Pursue every concrete improvement to simplicity and readability, however small.** Repeat
the review until a complete pass results in no changes.

### Run project checks

**Run the project's applicable checks** against the final implementation. Fix regressions
introduced by your changes and report any remaining failures or checks you couldn't run.

## Reporting

Report what you accomplished, the supporting evidence and anything that
remains unresolved.
