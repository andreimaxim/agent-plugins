# Agent Kit

Agent Kit is a Claude Code plugin for planning and building features, explaining code, writing for people or models, and designing AI evals.

## Skills and subagents

The table includes two proposed changes. The [released Claude plugin](plugins/claude/agent-kit/skills) uses `workflow` in place of `orchestrating` and does not yet include `uncovering-blind-spots`.

| Task | Description | Skills |
| :- | :- | :- |
| [Plan and build](plugins/claude/agent-kit/README.md#plan-and-build) | Shape a raw idea into a bounded plan, then implement it | `orchestrating`, `shaping`, `proving-changes`, `reviewing-changes`, `uncovering-blind-spots` |
| [Write for people](plugins/claude/agent-kit/README.md#write-for-people) | Explain code, choose names, and write plain prose for people to read | `explaining-code`, `naming-things`, `plain-writing` |
| [Write for models](plugins/claude/agent-kit/README.md#write-for-models) | Write and revise skills, system prompts, and other model instructions | `building-skills`, `building-agents`, `writing-prompts` |
| [Measure and improve](plugins/claude/agent-kit/README.md#measure-and-improve) | Build evals that find where an AI system falls short and show whether changes help | `generating-scenarios` |

The [plugin README](plugins/claude/agent-kit/README.md) describes the skills and subagents. Claude loads a skill when a request matches its description, and you can also invoke one directly as `/agent-kit:<skill>`.

## Install

For Claude Desktop sync or Antigravity, see [Install or update Agent Kit](INSTALL.md). For Claude Code in the terminal only, run:

```bash
claude plugin marketplace add andreimaxim/agent-kit
claude plugin install agent-kit@andreimaxim
```

Inside a Claude Code session, run these instead:

```
/plugin marketplace add andreimaxim/agent-kit
/plugin install agent-kit@andreimaxim
```

It's recommended to turn on auto-update, which is off by default for marketplaces outside Anthropic's own. To turn it on, run `/plugin` in a Claude Code session, open the **Marketplaces** tab, select `andreimaxim`, and choose **Enable auto-update**.

## Develop

Edit the skills and agents directly in the [Claude Code](plugins/claude/agent-kit/) and [Antigravity](plugins/antigravity/) plugins. To try local edits in Claude Code, install the plugin from your checkout:

```bash
claude plugin marketplace add ./
claude plugin install agent-kit@andreimaxim
```

## Release from `main`

For a release, update the version in both plugin manifests. Tag the release commit on `main` as `vX.Y.Z` and push the tag.

Claude can sync the marketplace after publication. Antigravity updates on request. Each client reports its own active version. Publishing a Git tag does not update every device.
