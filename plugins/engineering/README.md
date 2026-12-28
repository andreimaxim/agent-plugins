# Engineering Skills

Ask Claude Code for a change in ordinary language. For example:

> Our monitor gets a 500 from `/health?verbose=1` even though the tests are green. Can you fix it? Keep the plain `/health` response as it is. Please try it over HTTP too.

Claude decides whether to use `shaping` based on your request. To choose it explicitly, start your request with `/engineering:shaping`. The previous command, `/engineering:workflow`, still works.

## Skills

| Skill | Description |
| :--- | :--- |
| [`shaping`](skills/shaping/SKILL.md) | Defines and plans a change with you. Coordinates implementation, verification and review when you approve the plan and ask Claude to build it. |
| [`workflow`](skills/workflow/SKILL.md) | Invokes `shaping` under the previous command name. |
| [`proving-changes`](skills/proving-changes/SKILL.md) | Runs the software under realistic conditions to check whether a change works as intended. |
| [`reviewing-changes`](skills/reviewing-changes/SKILL.md) | Reviews a diff or pull request for bugs, security risks, design issues, readability and test coverage. |
| [`explaining-code`](skills/explaining-code/SKILL.md) | Uses the code and its history to explain how it works and why it changed. |
| [`naming-things`](skills/naming-things/SKILL.md) | Suggests clearer names for code, documentation and domain concepts. |
| [`uncovering-blind-spots`](skills/uncovering-blind-spots/SKILL.md) | Challenges assumptions and identifies questions that could change how you approach a problem. |
| [`plain-writing`](skills/plain-writing/SKILL.md) | Writes and edits messages, documents and interface text in plain language. |
| [`building-skills`](skills/building-skills/SKILL.md) | Creates and evaluates reusable skills, including when Claude should use them. |
| [`building-agents`](skills/building-agents/SKILL.md) | Defines and evaluates subagents, their roles, the tools they can use and the input they need. |
| [`writing-prompts`](skills/writing-prompts/SKILL.md) | Writes and revises instructions for skills, system prompts and subagent briefs. |
| [`generating-scenarios`](skills/generating-scenarios/SKILL.md) | Generates varied, realistic user requests for AI evaluations. |

## Custom subagents

| Subagent | Description |
| :--- | :--- |
| [`implementer`](agents/implementer.md) | Designs and implements the approved change, writes tests and runs the project's checks. |
| [`prover`](agents/prover.md) | Independently tests the running software and reports what the evidence confirms and what remains uncertain. |
| [`reviewer`](agents/reviewer.md) | Checks a plan or code change against the original request and looks for evidence that contradicts its assumptions. |
| [`writer`](agents/writer.md) | Edits technical plans and drafts review briefs from the plan, diff and verification results. |
