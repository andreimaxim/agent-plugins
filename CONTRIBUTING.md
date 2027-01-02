# Contributing to Agent Plugins

## Try local changes

Claude Code, Codex and Google Antigravity use the same skill files in [engineering](plugins/engineering/skills/) and [agent-design](plugins/agent-design/skills/). Run the commands below from the repository root. To try `agent-design`, replace `engineering` with `agent-design`.

| Client | Commands |
| :--- | :--- |
| Claude Code | `claude plugin install engineering --marketplace ./` |
| Codex CLI | `codex plugin marketplace add ./` then `codex plugin add engineering@andreimaxim` |
| Antigravity | `agy plugin install ./plugins/engineering` |

## Release a new version

For each plugin you release, bump `version` to the same value in its Claude Code manifest (`.claude-plugin/plugin.json`) and Agent Plugins manifest (`plugin.json`). Claude Code skips updates from GitHub when the version stays the same.
