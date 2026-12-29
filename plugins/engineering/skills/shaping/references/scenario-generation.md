# Scenario generation

Generate diverse, realistic scenarios that could expose failures
in the proposed change.

Preserve **independent judgment**. Supply the requirements, relevant
domain knowledge and operating constraints. Withhold implementation
details, previously identified scenarios, hypotheses and findings
that could bias scenario generation.

## Choose dimensions of variation

Identify characteristics of the system, its inputs, its environment
or its usage that could affect the outcome.

Choose dimensions that expose meaningful differences in behavior.
Consider which combinations could reveal failures that varying
each dimension independently would miss.

## Generate scenario tuples

Ask a fresh `general-purpose` subagent to generate distinct tuples
of realistic values across the selected dimensions.

Review the batch for:

- **Plausibility.** Could this combination occur in practice?
- **Diversity.** Does it exercise meaningfully different conditions?
- **Coverage.** Which important combinations are missing?
- **Risk.** Which combinations could expose the most serious failures?

Reject unrealistic combinations and near-duplicates. Ask the same
subagent for replacements, explaining what you kept and what the
revised batch needs to cover.

Revisit the dimensions if the combinations reveal a gap in your
understanding of the problem.

## Generate experiments

Ask a fresh `general-purpose` subagent per accepted tuple to design
one realistic experiment.

Each experiment should establish:

- **Preconditions.** What must be true before the experiment?
- **Action.** What interaction or sequence of events takes place?
- **Expected observations.** What should happen, what must never
  happen and what must remain unchanged?
- **Evidence.** What observations would distinguish success from
  failure?

Ground expected observations in the agreed requirements and
established system behavior. Identify expectations that depend
on unverified assumptions.

## Review coverage

Compare the generated experiments with the scenarios established
during collaborative design.

Eliminate redundant experiments, investigate conflicting expectations
and identify gaps in coverage.

Scale the number and depth of experiments to the risk of the change.
