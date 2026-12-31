# Contributing to Agent Plugins

## Try local changes

Claude Code, Codex and Google Antigravity use the same [skill files](plugins/engineering/skills/). To install from a local checkout instead of GitHub, run the commands for your client from the repository root.

| Client | Commands |
| :--- | :--- |
| Claude Code | `claude plugin install engineering --marketplace ./` |
| Codex CLI | `codex plugin marketplace add ./` then `codex plugin add engineering@andreimaxim` |
| Antigravity | `agy plugin install ./plugins/engineering` |

## Release a new version

For each release, bump `version` to the same value in the [Claude Code manifest](plugins/engineering/.claude-plugin/plugin.json) and the [Agent Plugins manifest](plugins/engineering/plugin.json). Claude Code skips updates from GitHub when the version stays the same.
