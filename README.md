# Agent Plugins

These [agent skills](#skills) help software engineers with everyday tasks, from tracking down a bug to choosing a clearer name for a method.

Start a new session in your project and describe the change in ordinary language. For example:

> Our monitor gets a 500 from `/health?verbose=1` even though the tests are green. Can you fix it? Keep the plain `/health` response as it is. Please try it over HTTP too.

## Skills

| Skill | Description |
| :--- | :--- |
| [`shaping`](plugins/engineering/skills/shaping/SKILL.md) | Plans a change with you and coordinates the work through review. |
| [`engineering`](plugins/engineering/skills/engineering/SKILL.md) | Guides a subagent through implementing an approved plan, running an experiment or making a repair. Includes guidance on design, testing and refactoring for assignments that change code. |
| [`explaining-code`](plugins/engineering/skills/explaining-code/SKILL.md) | Uses the code and its history to explain how it works and why it changed. |
| [`naming-things`](plugins/engineering/skills/naming-things/SKILL.md) | Suggests clearer names for code, documentation and domain concepts. |
| [`uncovering-blind-spots`](plugins/engineering/skills/uncovering-blind-spots/SKILL.md) | Challenges assumptions and identifies questions that could change how you approach a problem. |
| [`plain-writing`](plugins/engineering/skills/plain-writing/SKILL.md) | Writes and edits messages, documents and interface text in plain language. |
| [`writing-prompts`](plugins/engineering/skills/writing-prompts/SKILL.md) | Writes and revises instructions for skills, system prompts and subagent briefs. |
| [`generating-scenarios`](plugins/engineering/skills/generating-scenarios/SKILL.md) | Generates varied, realistic user requests for AI evaluations. |

## Installation

### Claude Code

From the terminal:

```bash
claude plugin install engineering --marketplace andreimaxim/agent-plugins
```

Or inside Claude Code:

```text
/plugin install engineering --marketplace andreimaxim/agent-plugins
```

To get automatic updates, run `/plugin`, open **Marketplaces**, select `andreimaxim` and choose **Enable auto-update**.

### Codex

#### ChatGPT desktop app

1. Open **Plugins** and add `https://github.com/andreimaxim/agent-plugins` as a marketplace.
2. Install `engineering` from the `andreimaxim` marketplace.

To refresh the list of available plugins from GitHub, open **Plugins** → **Marketplace** and click **Upgrade** next to `andreimaxim`. Refreshing the marketplace doesn't install `engineering` for you.

#### Codex CLI

```bash
codex plugin marketplace add andreimaxim/agent-plugins
codex plugin add engineering@andreimaxim
```

To update the plugin, run `codex plugin marketplace upgrade andreimaxim`, then run `codex plugin add engineering@andreimaxim` again.

### Google Antigravity

Install all plugins in this repository with the Antigravity CLI:

```bash
agy plugin install https://github.com/andreimaxim/agent-plugins
```

Run the same command again to update them.

## Contributing

See the [contributing guide](CONTRIBUTING.md) to try local changes or release a new version.
