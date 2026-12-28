# Plan review profile

Review the plan independently before implementation. For a narrow change, check the
affected code, callers and stated behavior. For new features or cross-component
changes, trace the call chains for hidden dependencies and failure modes.

## Plan-specific checks

Read the original request or ticket (including material comments), the drafted plan, and then the
code it touches, noting `HEAD` when inside a Git repository.

- **Interaction coverage.** Trace the agreed interactions and any the spike uncovered
  through the plan. Flag missing outcomes and unapproved scope changes.
- **Original request and settled decisions.** Verify that no requirement or ticket comment from the
  original request was silently dropped, and that settled user decisions are reflected accurately
  without reopening them unless they introduce a technical bug or hidden trap.
- **Success and constraints.** Block if the plan leaves out why the change matters, observable
  success, or what must stay true. Flag any unresolved conflict or trade-off the user didn't
  approve. For a metric, check the agreed target, measurement point, and conditions. A pending
  measurement alone doesn't block the plan.
- **Technical decisions.** Block on unapproved changes to commitments, scope, or operating
  obligations and unresolved decisions the user requires. For each technical mandate the user
  didn't specify, try to find a different design that meets every commitment. If you find one,
  flag the mandate as an implementation choice, even if it appears in `Behavior`.
- **Feasibility.** Check the evidence in `Feasibility` against the owning code and tests.
  Flag any rule, example, or scenario in `Behavior` that depends on an unsupported assumption
  or conflicts with a `Must not happen` invariant.
- **Plan scope and format.** Block plans that include permanent test checklists, test file edit
  plans, or API and reference documentation edit plans (allow only a brief risk or preparatory note
  when a shared fixture must change). Flag internal class, method, symbol, or database column names
  leaked into `Behavior`, implementation method bodies in `Feasibility`, prose duplicating a visual,
  or an unclear multi-component sequence that needs a table or diagram.
- **Optional sections.** Check for missing hazards, prerequisites, or agreed exclusions rather
  than expecting empty sections in `Constraints & Risks`.

## Assumptions and unverified claims

Verify every locally checkable claim against code, schema, and fixtures before reporting. Plan
review is static, so list any external, production-data, or runtime claim that cannot be
established statically and state what would change the verdict.
