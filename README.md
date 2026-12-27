# Agent Kit

Agent Kit is a Claude Code plugin for planning and building features, explaining code, writing for people or models, and designing AI evals.

## Skills and subagents

The table includes two proposed changes. The [released Claude plugin](plugins/claude/agent-kit/skills) uses `workflow` in place of `orchestrating` and does not yet include `uncovering-blind-spots`.

| Task | Description | Skills |
| :- | :- | :- |
| [Plan and build](src/README.md#plan-and-build) | Shape a raw idea into a bounded plan, then implement it | `orchestrating`, `shaping`, `proving-changes`, `reviewing-changes`, `uncovering-blind-spots` |
| [Write for people](src/README.md#write-for-people) | Explain code, choose names, and write plain prose for people to read | `explaining-code`, `naming-things`, `plain-writing` |
| [Write for models](src/README.md#write-for-models) | Write and revise skills, system prompts, and other model instructions | `building-skills`, `building-agents`, `writing-prompts` |
| [Measure and improve](src/README.md#measure-and-improve) | Build evals that find where an AI system falls short and show whether changes help | `generating-scenarios` |

The [plugin README](src/README.md) describes the skills and subagents. Claude loads a skill when a request matches its description, and you can also invoke one directly as `/agent-kit:<skill>`.

## Install

For Claude Desktop sync, Antigravity or Amp, see [Install or update Agent Kit](INSTALL.md). For Claude Code in the terminal only, run:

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

Edit skills under `src/skills/` and roles under `src/agents/`. Use Node 24 and npm to rebuild the packages, typecheck, run the offline tests and validate the Claude marketplace and plugin:

```bash
npm ci
npm run check
```

With `agy`, Git, Bash and `jq` installed, run `bash src/build/install.test.sh` to test Claude and Antigravity installation in a disposable home. No model account is required for these checks.

See [src/evals/README.md](src/evals/README.md) for the evaluation harness and methodology. Sampling and model grading cost money.

To try local edits, install the plugin from your checkout after rebuilding it:

```bash
claude plugin marketplace add ./
claude plugin install agent-kit@andreimaxim
```

## Release from `main`

Keep generated `plugins/` and `.claude-plugin/marketplace.json` out of ordinary source commits. They hold the most recent release. `npm run build` replaces the entire `plugins/` directory. CI builds and tests source changes even when the committed release stays unchanged.

1. In GitHub **Settings > Actions > General**, enable **Allow GitHub Actions to create and approve pull requests** if you want automatic PR creation. The workflow never approves or merges a PR.
2. In **Actions > Agent Kit**, select **Run workflow** on `main`. Select patch, minor or major. The workflow checks the new version, pushes a temporary `release/vX.Y.Z` branch and opens one PR. If repository policy blocks PR creation, use the comparison link in the workflow summary to open it yourself.
3. Review the generated files together. Merge only while the PR is current with `main`. CI checks the committed packages against a fresh build before tagging the release `vX.Y.Z` on `main`.

Claude can sync the marketplace after publication. Antigravity and Amp update on request. Each client reports its own active version. Publishing a Git tag does not update every device.
