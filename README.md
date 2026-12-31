# Claude Plugins

A Claude Code plugin marketplace for software engineering, technical writing, and AI evaluations.

| Plugin | Description |
| :--- | :--- |
| [engineering](plugins/engineering/README.md) | Plan and build features, review code, write documentation and prompts, and design AI evals. |

## Install

To install Engineering Skills from the terminal, run:

```bash
claude plugin marketplace add andreimaxim/claude-plugins
claude plugin install engineering@andreimaxim
```

Inside a Claude Code session, run these instead:

```
/plugin marketplace add andreimaxim/claude-plugins
/plugin install engineering@andreimaxim
```

It's recommended to turn on auto-update, which is off by default for marketplaces outside Anthropic's own. To turn it on, run `/plugin` in a Claude Code session, open the **Marketplaces** tab, select `andreimaxim`, and choose **Enable auto-update**.

## Develop

Edit the [skills](plugins/engineering/skills/) directly. To try local edits in Claude Code, install the plugin from your checkout:

```bash
claude plugin marketplace add ./
claude plugin install engineering@andreimaxim
```

## Updates from `main`

For each release, bump `version` to the same value in the [Claude Code manifest](plugins/engineering/.claude-plugin/plugin.json) and the [Agent Plugins manifest](plugins/engineering/plugin.json). Claude Code skips updates from GitHub when the version stays the same.
