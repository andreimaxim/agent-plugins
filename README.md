# Claude Plugins

A Claude Code plugin marketplace for software engineering, technical writing, and AI evaluations.

| Plugin | Description | Install name |
| :--- | :--- | :--- |
| [Engineering Skills](plugins/engineering/README.md) | Plan and build features, review code, write documentation and prompts, and design AI evals. | `engineering@andreimaxim` |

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

Edit the skills and agents directly in the [Claude Code plugin](plugins/engineering/). To try local edits in Claude Code, install the plugin from your checkout:

```bash
claude plugin marketplace add ./
claude plugin install engineering@andreimaxim
```

## Updates from `main`

Claude Code uses the Git commit as the plugin version. Push changes to `main` without bumping a version or creating a tag. Users who enable auto-update receive the changes the next time Claude Code checks for updates.
