# Agent Plugins

The [skills](#skills) come in two plugins. Use `engineering` to plan, implement and review software changes. Use `agent-design` to build skills, write prompts and generate evaluation scenarios.

Start a new session in your project and describe the outcome you want. You don't need to know which skills to use or mention them by name. For example:

> Our monitor gets a 500 from `/health?verbose=1` even though the tests are green. Can you fix it? Keep the plain `/health` response as it is. Please try it over HTTP too.

## How the skills are designed to work

The main agent **directs the work and checks the results**. It delegates when a subagent can get the context it needs at little cost. For example, a subagent can review a plan you helped develop without reading the entire design conversation. The main agent handles a small follow-up directly when briefing another agent would take more effort than doing the work.

Each agent **chooses skills on demand** as the task unfolds. Prompts and subagent briefs describe the outcome, constraints and evidence needed. They don't prescribe which skills to load or require a special phrase to trigger them.

Skills should **work on their own and together**. Each skill should help even when it's the only one installed. When several apply, the agent should be able to follow their guidance together without repeating work or resolving conflicting instructions.

## Skills

### `engineering`

| Skill | Description |
| :--- | :--- |
| [`shaping`](plugins/engineering/skills/shaping/SKILL.md) | Investigates a problem, develops a technical plan with you and has it independently reviewed before asking for your approval. |
| [`engineering`](plugins/engineering/skills/engineering/SKILL.md) | Guides a subagent through implementing an approved plan, running an experiment or making a repair. Includes guidance on design, testing and refactoring for assignments that change code. |
| [`explaining-code`](plugins/engineering/skills/explaining-code/SKILL.md) | Uses the code and its history to explain how it works and why it changed. |
| [`naming-things`](plugins/engineering/skills/naming-things/SKILL.md) | Suggests clearer names for code, documentation and domain concepts. |
| [`uncovering-blind-spots`](plugins/engineering/skills/uncovering-blind-spots/SKILL.md) | Challenges assumptions and identifies questions that could change how you approach a problem. |
| [`plain-writing`](plugins/engineering/skills/plain-writing/SKILL.md) | Writes and edits messages, documents and interface text in plain language. |

### `agent-design`

| Skill | Description |
| :--- | :--- |
| [`building-skills`](plugins/agent-design/skills/building-skills/SKILL.md) | Creates and evaluates reusable skills, including when an agent should use them. |
| [`writing-prompts`](plugins/agent-design/skills/writing-prompts/SKILL.md) | Writes and revises instructions for skills, system prompts and subagent briefs. |
| [`generating-scenarios`](plugins/agent-design/skills/generating-scenarios/SKILL.md) | Generates varied, realistic user requests for AI evaluations. |

## Installation

If you use `writing-prompts` or `generating-scenarios` from `engineering` 1.x, install `agent-design` when you upgrade. In Claude Code and Codex, change the `engineering:` prefix on those two skills to `agent-design:`. Antigravity uses the skill names without a prefix.

### Claude Code

Run the command for each plugin you want:

```bash
claude plugin install engineering --marketplace andreimaxim/agent-plugins
claude plugin install agent-design --marketplace andreimaxim/agent-plugins
```

Or inside Claude Code:

```text
/plugin install engineering --marketplace andreimaxim/agent-plugins
/plugin install agent-design --marketplace andreimaxim/agent-plugins
```

To get automatic updates, run `/plugin`, open **Marketplaces**, select `andreimaxim` and choose **Enable auto-update**.

### Codex

#### ChatGPT desktop app

1. Open **Plugins** and add `https://github.com/andreimaxim/agent-plugins` as a marketplace.
2. Install `engineering`, `agent-design` or both from the `andreimaxim` marketplace.

To refresh the list of available plugins from GitHub, open **Plugins** → **Marketplace** and click **Upgrade** next to `andreimaxim`. Refreshing the marketplace doesn't install new plugins for you.

#### Codex CLI

Add the marketplace once, then run `codex plugin add` for each plugin you want:

```bash
codex plugin marketplace add andreimaxim/agent-plugins
codex plugin add engineering@andreimaxim
codex plugin add agent-design@andreimaxim
```

To update, run `codex plugin marketplace upgrade andreimaxim`, then repeat the `codex plugin add` command for each installed plugin.

### Google Antigravity

Install all plugins in this repository with the Antigravity CLI:

```bash
agy plugin install https://github.com/andreimaxim/agent-plugins
```

Run the same command again to update them.

## Contributing

See the [contributing guide](CONTRIBUTING.md) to try local changes or release a new version.
