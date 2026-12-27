# Engineering Skills

## Plan and build

Ask Claude Code for a change in ordinary language. For example:

> Our monitor gets a 500 from `/health?verbose=1` even though the tests are green. Can you fix it? Keep the plain `/health` response as it is. Please try it over HTTP too.

Claude decides whether to use `workflow` based on your request. You don't need any extra setup. To choose it explicitly, start your request with `/engineering:workflow`. The proposed replacement is `/engineering:orchestrating`.

### What you approve

Claude checks the request against the code and asks about decisions that affect behavior, scope or constraints. The main agent runs an experiment in a disposable Git worktree every time it shapes a change. A small fix may need only a quick reproduction and trial correction. A change spanning components may need an experiment across them.

A separate reviewer checks the draft before you see the plan covering `Goal`, `Behavior`, `Approach` and optional `Constraints & Risks`.

You approve the outcome and constraints. For example, a CSV export must finish within the agreed time, keep the current format and require no new service. A prototype shows one way to meet those requirements. The implementer can choose another. If you supply an already approved technical plan, Claude checks that it still fits and asks again only if a decision changes.

### What happens after approval

The main conversation keeps the plan and coordinates the work:

- The implementer owns design, preparatory refactoring, code, tests and the project's deterministic checks.
- Claude checks the evidence and runs any remaining experiments. For example, a passing test of a JSON helper doesn't establish what the HTTP server returns.
- Fresh subagents read the plan and diff in parallel to look for regressions, security issues, missing tests and design or readability problems. They don't receive the verification results.
- Claude uses `plain-writing` to prepare a review brief from the final diff and evidence.

Confirmed failures go back to the implementer. Claude repeats checks, rechecks affected runtime behavior and reviews the updated diff. The result is a brief you can use before reading the diff, with the changes left in your working tree. Claude asks if a fix would change the agreement or if it cannot proceed.

### Other entry points

- `/engineering:shaping` plans or revises a change without starting implementation.
- `/engineering:reviewing-changes` reviews a branch, diff or pull request without editing it.
- `/engineering:proving-changes` verifies an existing change and reports what the evidence shows and what remains uncertain.
- Proposed: `/engineering:uncovering-blind-spots` looks for assumptions you've overlooked and questions you haven't asked.

### Tools and permissions

The plugin contains Markdown instructions and references. A code review can run five subagents and incur model charges. Claude Code's permissions still apply to file access, Git, builds, tests, local services and temporary worktrees. Approval of a plan does not authorize commits, pushes, deployments or writes to shared systems.

### Sources

The workflow draws on [Shape Up](https://basecamp.com/shapeup), [pstack](https://github.com/cursor/plugins/tree/main/pstack), Bryan Cantrill's [Execution in the Kingdom of Agents](https://speakerdeck.com/bcantrill/execution-in-the-kingdom-of-agents-reflections-on-abstraction-and-complexity) and Boris Tane's [Outcome driven development](https://outcomedrivendevelopment.com/).

The subagents draw on Amp's subagent patterns, [proving-changes](https://github.com/ampcode/official-plugins/blob/main/skills/proving-changes/SKILL.md) and Brendan Gregg's [benchmarking checklist via pstack](https://github.com/cursor/plugins/blob/main/pstack/skills/benchmark-checklist/SKILL.md).

## Write for people

The plugin helps Claude Code write text that people read, such as explanations of code, names in code, documentation, and website text.

### Skills

- `explaining-code` explains how code works, why it was designed that way, and what a change does.
- `naming-things` chooses, reviews, and upgrades names for code, docs, and domain concepts, reaching for established terms of art, maintaining a ubiquitous language (and challenging misleading conventions), coining concrete nouns or local metaphors when no term exists, and reframing unnamed problems.
- `plain-writing` writes and revises text for standalone messages, documents, websites, and interfaces, using plain language and consistent structure.

### Example prompts

- `/engineering:explaining-code Explain how a request reaches the database in this repository. Read the relevant code and show the call path.`
- `/engineering:naming-things Review the name documentDate in this checkout. Trace where it is set and read, then recommend a name without editing files.`
- `/engineering:naming-things Our payment webhook runs twice on timeout retries and double-charges customers. Before we code anything, help me frame what kind of problem this is.`
- `/engineering:naming-things RiskRestrictionService and 'restricted' mode feel vague and bureaucratic. Help me find a concrete name that fits the behavior and gives us clean verbs.`
- `/engineering:plain-writing Rewrite this sentence in plain language: We leverage a robust orchestration layer to seamlessly facilitate data ingestion.`
- `/engineering:plain-writing Review the text on this website so people can understand it easily. Check sentence structure, word order, and terminology, and preserve the facts and important qualifications.`

For a code question, open the relevant repository and identify an entry point or symbol that exists in it.

### Tools and permissions

The plugin contains Markdown instructions and a license notice. It includes no hooks, executable scripts, MCP servers, package dependencies, or background services.

Claude can read the code and documents relevant to your question. For historical explanations, it can read Git history and related pull requests, issues, or design records through the tools available in your session. Those lookups may contact GitHub or another source you use for the task.

A requested rename can edit files and run the repository's checks. Explanations and naming advice don't authorize unrelated code changes. When useful, the explaining skill can create a rendered page with an available artifact tool or offer an HTML file you can open. Claude Code's permissions and your project settings still apply.

### Sources

`explaining-code` draws on HumanLayer's `show-me` skill and the `explaining-code` skill in Amp's official plugins. `naming-things` adapts Koleman Nix's “How to name things” and draws on Lauren Tan's `reframe` skill in `pstack`.

`plain-writing` adapts Shreya Shankar's “Five Principles for Generating Readable AI Text in Bulk,” published October 29, 2026. It combines the article's principles with the 25 rules and inline examples from `docwriter-org/plain-writing-skill`. Related guidance is grouped by topic, with instructions before explanations and concise `Before` and `After` examples.

The sentence and list-length rules distinguish prose from short labels and required data. The opening Accuracy and output rules require edits to preserve facts and qualifications, exclude code, identifiers, and exact quotations from style changes, and return paste-ready output without unsolicited edit lists.

## Write for models

The plugin helps Claude Code write and revise instructions that an agent reads, such as skills, subagent system prompts, and subagent briefs.

### Skills

- `building-skills` defines, validates, and evaluates reusable skills, including their scope, activation conditions, layout, and references.
- `building-agents` defines, validates, and evaluates reusable subagents, including their role, configuration, tool boundaries, and caller input contracts.
- `writing-prompts` writes and revises instructions for an agent across skill bodies, subagent prompts, and briefs.

### Example prompts

- `/engineering:building-skills Create a skill for writing release notes from the current branch's changes. Define when it should load and when it shouldn't.`
- `/engineering:building-agents Review agents/dependency-auditor.md. Check whether it can modify files and whether its description tells callers what to supply.`
- `/engineering:writing-prompts Review this subagent prompt for repeated or conflicting instructions, and propose a version that states the expected result instead of a step list.`
- `/engineering:writing-prompts Write a brief for a reviewing subagent to check the current branch's changes without biasing its conclusion.`

For a repository-specific request, open that repository and identify the file or workflow you want to change.

### Tools and permissions

Claude can read and edit the instruction files relevant to your request.

`building-skills` and `building-agents` ask you to agree on the scope and cost of formal evaluations before running them. Your provider's normal charges apply.

Claude Code's permissions and your project settings still apply to file edits and tool calls.

## Measure and improve

The plugin helps you build and extend evals for an AI system. The [`generating-scenarios`](skills/generating-scenarios/SKILL.md) skill covers the first step of the workflow below. You carry out the remaining steps separately.

### Eval workflow

1. Generate scenarios. Decide which situations you want to cover and write a realistic user request for each one.
2. Prepare the scenarios for execution. Set up the application state and test data each request needs. Record the expected outcome wherever you already know it. You don't need a complete answer key before you start.
3. Run the scenarios and collect traces. Send each request to the system and capture its actions, tool results and final response.
4. Analyze errors. Read the traces, note the first meaningful mistake in each failed interaction and group similar mistakes into failure modes.
5. Build evaluators. Choose which failure modes matter most and write checks that distinguish those failures from acceptable behavior.

### Skills

Use `generating-scenarios` when you have too few real traces or want to explore a gap in coverage. Claude pauses for your feedback after each step:

1. Claude proposes three sampling dimensions. For a pull request summarizer, you might vary the size of the change, how many services it touches and who will read the summary.
2. Claude generates 20 tuples, each combining one value from each dimension you approved. One tuple might be `(large change, three services, on-call engineer)`.
3. Claude writes one request for each tuple you approve. For example, "I'm on call tonight and this PR is going out in an hour. What changed across the three services, and what should I watch for?"

If most requests lack variety along a particular dimension, Claude shows you examples and suggests how to revise the dimensions. It stops before execution or grading.

### Example prompts

- `Let's prepare the data for synthetic traces for the upgrading-gems skill.`
- `Our pull request summaries look good on small changes. Help me extend the eval to cover changes that span several services.`

### Tools and permissions

Claude can read project files and existing evals. It delegates tuple generation to a subagent, then uses a fresh subagent to write the request for each approved tuple. These calls use your session's permissions and can incur model charges.

### Sources

The workflow draws on Shreya Shankar and Hamel Husain's [guide to synthetic data](https://hamel.dev/blog/posts/evals-faq/what-is-the-best-approach-for-generating-synthetic-data.html) and their course materials on [generating synthetic data](https://github.com/ai-evals-course/evals-skills/tree/main/skills/generate-synthetic-data) and [writing user requests independently](https://github.com/ai-evals-course/cartwheel-homeworks/tree/main/scenarios/skill).

## License

The plugin's original material and the original plain-writing rules are MIT-licensed. The [LICENSE](skills/plain-writing/LICENSE) file contains the MIT terms and copyright notices for Andrei Maxim and Shreya Shankar.

The article text and transcribed figures in `plain-writing` remain attributed to Shreya Shankar. The article invites readers to use its checklist in coding agents or make a skill from it. Its source repository does not include a license file, and the plugin's MIT notice does not relicense the article.
