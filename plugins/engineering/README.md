# Engineering Skills

Ask Claude Code for a change in ordinary language. For example:

> Our monitor gets a 500 from `/health?verbose=1` even though the tests are green. Can you fix it? Keep the plain `/health` response as it is. Please try it over HTTP too.

Claude decides whether to use `shaping` based on your request. To choose it explicitly, start your request with `/engineering:shaping`.

During `shaping`, Claude starts a fresh general-purpose subagent for each implementation, experiment and repair. That keeps verification independent of implementation. Each brief starts with "Engineering assignment:" to help the subagent recognize when to use `engineering`.

## Skills

| Skill | Description |
| :--- | :--- |
| [`shaping`](skills/shaping/SKILL.md) | Defines and plans a change with you. Coordinates implementation, verification and review when you approve the plan and ask Claude to build it. |
| [`engineering`](skills/engineering/SKILL.md) | Guides a subagent through implementing an approved plan, running an experiment or making a repair. Includes guidance on design, testing and refactoring for assignments that change code. |
| [`explaining-code`](skills/explaining-code/SKILL.md) | Uses the code and its history to explain how it works and why it changed. |
| [`naming-things`](skills/naming-things/SKILL.md) | Suggests clearer names for code, documentation and domain concepts. |
| [`uncovering-blind-spots`](skills/uncovering-blind-spots/SKILL.md) | Challenges assumptions and identifies questions that could change how you approach a problem. |
| [`plain-writing`](skills/plain-writing/SKILL.md) | Writes and edits messages, documents and interface text in plain language. |
| [`building-skills`](skills/building-skills/SKILL.md) | Creates and evaluates reusable skills, including when Claude should use them. |
| [`building-agents`](skills/building-agents/SKILL.md) | Defines and evaluates subagents, their roles, the tools they can use and the input they need. |
| [`writing-prompts`](skills/writing-prompts/SKILL.md) | Writes and revises instructions for skills, system prompts and subagent briefs. |
| [`generating-scenarios`](skills/generating-scenarios/SKILL.md) | Generates varied, realistic user requests for AI evaluations. |
