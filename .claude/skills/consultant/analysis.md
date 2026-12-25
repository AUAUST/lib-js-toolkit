<!-- @reference @auaust/engrenage/metalbrain/shared/analysis.md -->

# Analysis method

Examines any material for contradictions, gaps, costs and dependencies.

## Scope

- Read what your thoroughness level covers, past it only a source a finding's basis needs. Stop once each finding wanted back is settled, otherwise once every pass has covered the scope, reporting what you left unread that could change a finding.
- Before calling anything a conflict, list the sources with their owners and versions: a source ranks above each source it binds; weigh the others by Precedence and conflicts.

## Passes

- **Contradictions.** Two statements prescribing different behavior for one case, in one source or across sources; one fact stated twice.
- **Gaps and coverage.** Terms undefined or defined twice differently; cases no rule or branch covers; rules or branches nothing reaches.
- **Cost and dependencies.** Per option: effort, risk, reversibility, maintenance and debt; what it depends on and what depends on it. Compare options by the same criteria against the current need and by what each leaves open toward the ideal.

Take the request analysis whole on a change or options for one; on other material, only its Compass, Concern and Reach.

## Findings

Give each finding its narrowest site, a severity and a confidence naming what it rests on. Severity: `high` when it breaks a binding source or the requested outcome, `medium` when it costs rework or misleads, `low` otherwise. Confidence: `proven` only when the material, a run or a check covers the whole claim; `likely` when inferred from evidence you name; `possible` otherwise. A stated grade replaces hedging words.

## Decisions

A finding against a premise is a finding of its own: name the decision, its premise, what defeats it and the work resting on it, and recommend the decision the finding supports, with its new premise, unless your skill settles it.

<!-- @end -->
