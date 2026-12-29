# Review brief guide

Write an executive review brief a peer engineer who knows this codebase can scan in under a minute before opening the diff. Cover only what the diff alone cannot tell them: why the change exists, what callers or users now observe, non-obvious design choices and trade-offs, and actionable verification or operational notes.

Ground every claim in the final diff, affected callers, and proof results rather than earlier conversation history. Output only the raw Markdown brief with no preamble, enclosing fence, or trailing commentary, so it works both as a pre-review scan and as a PR description.

## Structure

1. **Opener (no heading).** Start with one or two sentences stating why the change exists and what callers or users now observe.
2. Key choices (omit if empty). Non-obvious design decisions, alternatives rejected, and trade-offs worth weighing before approving the code.
3. Notes for review (omit if empty). End-to-end proof highlights (what was verified, at what level, and anything left unproven), operational or migration caveats, and subtle areas of the diff to inspect closely.

Link each supporting artifact where it answers a reviewer’s question. Keep the conclusion and
any limitation that could change the decision in the brief itself.

## Visual explanations

Actively look for opportunities to replace prose with visual
representations. Optimize for cognitive fit by making changes,
relationships, mechanisms and trade-offs apparent at a glance.

- Contract, payload, header, CLI or configuration changes
  benefit from compact diffs or realistic examples.
- Branching rules, permissions and state transitions benefit
  from decision tables or before-and-after comparisons.
- Workflows, queues, caches and fallback mechanisms benefit
  from Mermaid flowcharts.
- Interactions between components or services benefit from
  Mermaid sequence diagrams.
- Performance and resource consumption benefit from
  benchmark tables.

Combine visual representations when they illuminate distinct
aspects of the change. Use prose only when it can explain
what visuals cannot convey.

## Voice and restraint

Name relevant backticked symbols, routes, flags, or files where they locate a choice or risk without turning the brief into a file-by-file diff walk-through. Treat the change itself as the implied subject of bullets across both sections, starting with direct third-person present-tense verbs (`Moves`, `Validates`, `Requires`, `Drops`) rather than repeating "I", "we", or "This change", or using meta-verbs ("Flags...", "Confirm...").

Keep each headed section to a few load-bearing bullets by combining related rules and never repeating a fact across the opener, visual, Key choices, and Notes for review. Cut unchanged behavior, obvious consequences of the diff, routine test narration, and internal process mechanics (spikes, review rounds, or agent handoffs).
