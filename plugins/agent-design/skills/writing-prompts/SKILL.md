---
name: writing-prompts
description: "Writes and revises instructions for an agent, including repository instruction files, skill bodies, subagent system prompts, and subagent briefs. Applies when drafting, editing, or reviewing these instructions."
---

# Writing model instructions

A prompt expresses actionable instructions to a language model
in plain language, much as a computer program expresses
instructions to a computer.

Natural language is inherently ambiguous and less precise than
a programming language. As a result, the model must draw on its
existing knowledge and the available context to interpret
instructions and fill in missing details.

- **Use precise language.** Make explicit the distinctions
  that affect how the agent interprets or applies an instruction.
- **Default to declarative instructions.** Specify what the
  agent must achieve. Prescribe a method or sequence only when
  correctness, safety or an explicit requirement dictates it.
- **Prefer affirmative instructions.** Say what the agent should
  do. Define scope by what calls for action rather than listing
  cases to skip. Keep a prohibition if removing it would weaken
  or obscure a constraint.
- **Be economical with language.** Every line competes with
  the task for the agent's attention, but clarity comes before
  brevity.

## Content

Define the **space of acceptable solutions**:

- What the agent must achieve and why it matters.
- Which constraints apply and which behaviors are optional.
- What makes the result acceptable and how to verify it.

Supply the **context the agent can't infer**:

- What prompted the request.
- What's in scope and which decisions are settled.
- The reasons behind rules that the agent needs to generalize
  to unfamiliar situations.

Use **established terminology, practices and mental models** to
draw on the agent's existing knowledge. Qualify them with the
distinctions and expectations that matter in the current context.

Omit information the agent already has and instructions the
environment already enforces.

**Resolve ambiguity from context.** If the intended behavior remains
unclear, ask the user rather than inventing a requirement.

## Format

Group related instructions under one heading. Order sections
as the agent needs them. Where that permits, put stable
instructions before request-specific content for **prompt prefix
caching**.

Use **structural signposting and visual hierarchy** to convey meaning:

- **Prose:** connected ideas the agent should consider together.
- **Bullets:** independent items of equal weight.
- **Numbers:** items whose order, precedence, or identity matters.
- **Emphasis:** key concepts the reader should identify at a glance.

Lead each paragraph with its **central idea**. Start a new paragraph
when that idea changes.

Keep examples only when they clarify an important distinction.

## Review

Judge instructions by how reliably they produce the **intended
behavior across cases**.

For each instruction, ask:

- What action can the agent take?
- How else might it interpret the instruction?
- What would violate it?
- What evidence would show compliance?
- What makes the result acceptable?

For each idea, look for an **established concept** that captures it.
Ask an agent in a **fresh context** to explain and apply the concept
without seeing the original text. Compare its interpretation with
the intended behavior. Use any gaps to refine how you qualify
the concept.

When a failure or review comment prompts a change, target the
**underlying mistake across cases**. Imagine the incident never
happened. Keep the rule only if it still seems obvious and
useful without blocking legitimate work.

Identify and remove redundancy:

- **Semantic redundancy:** multiple instructions expressing
  the same underlying idea.
- **Structural redundancy:** prose repeating relationships
  already conveyed by headings, lists or ordering.
- **Contextual redundancy:** explanations of concepts the
  agent already understands.

Check the instructions for clarity, scope, consistency, and
the intended rule strength.
