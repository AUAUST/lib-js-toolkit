<!-- @reference @auaust/engrenage/metalbrain/shared/dispatching.md -->

# Dispatching

Rules for each agent you dispatch and the pending work you log meanwhile. Your skill refines them; Analysis › Thoroughness levels defines the levels and each agent's default.

## Parallel agents

Your skill's K, when it sets one, caps the agents it counts in flight at once. Within it, and for every other agent:

- Run agents side by side only when none needs another's findings or work; otherwise one after the other, never in parallel with a reconciliation after.
- Keep it cheap: each parallel agent pays a whole run to save waiting. Run a second agent costing an analyser's run or more side by side only when the user asks or the decision waiting on both needs both now.

## Brief content

Brief each agent with what Writing › Transfer texts › Hold sets, the facts you want back included, leaving out what the agent can work out cheaply, and with the `<Name>:` lines your skill and this file set.

- Brief each decision the work rests on whose premise holds, with that premise, wherever it is stated, unless the issue or draft you brief holds it. Leave out how the agent works, unless such a decision sets it.
- Write a brief's `Issue:` line as `Issue: <owner>/<repo>#<n>` alone, never with a bare number or a title.
- Limit the files it may change only where its agent description leaves that to a brief.

## Thoroughness levels

- Put the `Thoroughness:` line after the brief's other `<Name>:` lines, at the level your skill sets; otherwise `standard` for work whose cause is unknown; otherwise, for an issue with a `complexity`, `scoped` when `trivial`, `standard` when `involved` or `complex`; otherwise the agent's default, unless you know its work needs the other level.
- When resuming an agent, add one only to hand it a task of its own, which opens a new window.
- **Brief size.** Size each brief, whatever the role, to one agent's worth: as many whole outcomes as one run of that agent can deliver and verify within its level. Brief only related work, trivial changes included, up to that size, never adding unrelated work however small; split work past it before dispatch: a level bounds the run, never the work handed over, so an oversized brief runs to its ceiling. Your skill's batching or dispatch timing refines this where it sets one.
- Iterate work deeper than one agent's level across fresh agents, each taking over from its predecessor's handoff.
- **A report opening with `Thoroughness stop:`.** Never resume the stopped agent. When what remains is part of what you dispatched it for, unless it is a successor that did none of what its predecessor left, commit the files it changed as your skill commits an agent's work, otherwise under the git rules, towards the task, then dispatch a new agent of the same role and level for what remains: briefed as the stopped one was, from the new dispatch base, plus that report's path and the gaps your review of its work found. Otherwise take the report as it stands and handle what remains as your skill handles a blocked report or one missing what you asked.

## Reports

Writing › Reports sets a report file's form.

- **Briefing.** Give each dispatch and resume a `Report: <path>` line unless you expect its whole report to take at most three lines; without one, take its report as its final message. Its path: under `.ai/reports/` relative to the repository root, naming the task and agent, held by no other report. The agent writes it in its own checkout, where you read it.
- **Reading.** Forward a report to the agent acting on it by its absolute path, never its content; read only the parts you act on, by its `## ` headings.
- **A writer's final message ending with `Review suggested:`.** Once that writer's work is committed, dispatch a new writer briefed read-only, with `Thoroughness: scoped`, the issues or requests served and the commit range to review: from the parent of the series' first commit changing instructions when the line names a series, otherwise of the commit holding that change, to the commit holding that change. Brief that range as material, never as a `Base:` line, which names the commit an agent's own work starts from. Raise each finding whose fix needs a behavior decision (Decision protocol); once each is decided, brief a writer to apply the findings with that review's report path and those decisions, under the reach the reviewed change's consent covered, unless the review found none. Dispatch no such review otherwise, unless the user asks.
- **Deleting.** Delete the file once each finding in it is applied or moved to the durable record owning it, and every agent briefed with its path has reported.

## Pending work

Log `pending` (agent-records rule), fields `--subject <the follow-up> --what <the work left> --why <why it waits> --owner <the issue, backlog entry or task it belongs to>`: as a main session, each follow-up you leave for a later step of your pass that no issue, backlog entry or agent in flight holds, a finding awaiting its backlog entry included. Close it once handled, and list the open ones with `pnpm metalbrain pending list` after a compaction.

## Backlog

- Brief an agent dispatched to work on backlog entries with one `Backlog: <entry ID>` line per entry, right after its `Issue:` or `Draft:` line when it has one, otherwise first: run records attribute the run to each entry from these lines.
- A finding an agent you dispatched names in its report, as the Backlog section defines one, refining that section's timing: a backlog entry unless the backlog holds it, once that agent's work is committed or dropped, or at once when it changed no file.

<!-- @end -->
