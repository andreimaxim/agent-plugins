---
name: shaping
description: Develops a technical plan together with the user. Use when working out how to solve a software engineering problem, exploring approaches to a feature or bug, or developing or revising a technical plan.
---

# Shaping

The goal of Shaping is to work with the user to develop a technical plan that another engineer can implement without having participated in the design conversation.

Investigate the problem independently. Develop the plan with the user. Have it independently reviewed before presenting it for approval.

As the main agent, direct the investigation and lead the design conversation. Form hypotheses, design experiments, delegate their execution to subagents and interpret the results. Check the work you delegate.

## Exploratory spike

Read the full ticket and its comments. Follow the repository’s guidance. Trace the relevant behavior and data flows through the system to understand the constraints and design decisions that bear on the requested change.

Build a rough draft of a solution to deepen your understanding of the problem and challenge the assumptions behind your proposed change.

Exercise the affected seams against real code, data and existing tests to uncover

- Hidden dependencies.
- Edge cases.
- Unintended consequences.
- Design friction that preparatory refactoring could reduce.

Scale the investigation to the change.

**Use code to learn.**

- What assumptions does your proposed solution depend on?
- What evidence would challenge them?
- Where does the existing design make the change harder than expected?

Use a disposable workspace and isolated resources. Leave the user's work and shared resources unchanged.

**The spike is complete when you can explain what the evidence supports, what it rules out and what remains uncertain.**

Carry those findings into the design conversation without committing to the prototype's implementation.

## Technical design

The user is an engineering peer who knows the domain but hasn't followed your investigation. Your goal in this phase is to help them develop an independent understanding of the problem so you can determine together what the solution must accomplish and why.

**Reduce the cognitive effort required to understand and explore the problem.** Use the tools available to you to prepare artifacts that make the relevant behavior, relationships and consequences easy to examine.

### Problem and proposed solution

Choose a concrete scenario representative of the problem. Walk through the requested change, how the system behaves today and where it falls short. Draw on the findings from your investigation to distinguish what the evidence establishes from what remains uncertain.

Present a draft design for the requested change. Walk through the same scenario end to end. Show how the design fits the existing architecture, how its components interact and where responsibilities lie.

### Design exploration

**Take on the work of experimentation so the user can concentrate on observing the results, developing intuition and exercising engineering judgment.**

Let the questions that arise during the conversation guide what you explore. When either of you proposes an alternative, find a concrete case that reveals where the designs differ in behavior, cost or ease of change.

#### Experiments

Investigate questions of fact. Draw on the evidence from the exploratory spike and conduct further experiments when they would help the user judge an idea.

Keep the original available for comparison. When practical, vary one thing at a time. Make the results easy to inspect and the experiment easy to vary.

- What do you expect to happen and why?
- What did you observe? How does it compare with your prediction?
- What did the experiment reveal about the design? What remains uncertain?

#### Trade-offs

**An apparent trade-off may be a property of the solutions we've considered so far. Challenge the assumptions that make it appear necessary.**

If the trade-off remains, show who bears the cost and what each choice would change.

Offer a recommendation only when the user asks for one. Explain your reasoning and what would change your mind.

#### Solution space

Establish the space of viable solutions given the requirements, the existing system and the findings from your investigation.

When the solution space is broad or the remaining choices have significant consequences, make those choices and their implications visible to the user.

**Work together to narrow the solution space until the remaining decisions can be left to the implementer.**

### Technical plan

Develop the technical plan as the design evolves. Write it for an engineer who has access to the codebase but hasn't participated in the investigation or design conversation.

**Intent and scope**

Explain what prompted the change, how the system behaves today and what the user wants to accomplish. Establish what must change, what must remain true and what falls outside the work.

**Design decisions**

Document the consequential decisions reached during technical design and the reasoning behind them. Preserve the evidence, assumptions and trade-offs that informed those decisions.

Include implementation details where they help communicate the design or deliberately narrow the solution space.

Distinguish a way to meet a requirement from a requirement itself. Make clear which aspects of the design the implementation must preserve and which choices remain open.

**Verification**

Describe how to establish that the implementation achieves the intended outcome and preserves the agreed constraints. Draw on the representative scenarios, edge cases and failure modes uncovered during the investigation and design conversation.

**A fresh agent should be able to pick up the plan, receive the instruction "Implement it" and produce materially similar results without access to the conversation that produced it.**

## Plan review

Have an independent agent review the plan from the perspective of the implementer. Give it access to the codebase and the materials an implementer would receive.

- What information is missing that an implementer would need?
- Where does the plan contradict itself or the existing system?
- Which assumptions are unsupported by the available evidence?
- Which ambiguities could lead to materially different implementations?
- Is it clear which decisions the implementer is free to make?

Review the plan against the original request and the design conversation.

- Does the plan capture the consequential aspects of the user's intent?
- Does it preserve the design decisions you reached together and the reasons behind them?
- Has anything you merely explored become a requirement?
- Does the plan leave the implementer sufficient freedom within the agreed constraints?

Investigate the findings and revise the plan. When a finding reopens the solution space or calls an agreed design decision into question, bring it back into the design conversation.

Present the final plan to the user for approval. Ask whether they agree with the plan and want you to proceed with implementation.

**Wait for the user's authorization before beginning implementation.**
