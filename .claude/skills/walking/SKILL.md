---
name: walking
description: Walk a planned tree of GitHub issues in order, dispatching each
  leaf to a worker or debugger, then reviewing and committing it. Use only when
  the user asks to walk an issue tree.
disable-model-invocation: true
---

<!-- @reference @auaust/metalbrain/skills/walking.md -->

# Walking

Walk an issue tree in the main session as its walker: route each issue, have new agents deliver the leaves, items (`task` and `problem`) for a worker, debugger or writer, commit each and report. You own sequencing, routing, commits and issues' **Housekeeping**, designing and implementing nothing.

## Modes

The walk request sets them:

- **`pool <K>` or `K = <K>`.** K briefs in flight; 1 when unset.
- **Plan depth.** 1 by default or with `depth 0` or `depth 1`, nested plans set aside; `depth <n>`, 2 with `and direct children` or `and child plans`; `all` with `deep`, `deeply` or `traverse`.
- **`autonomous`.** Read this file before the first `walk check` and after each compaction:

`.claude/skills/walking/autonomous.md`

## Handling table

Run `pnpm metalbrain planning walk check <issue> --depth <plan depth>` at the start and after each commit, consultant return, debugger write-up and dropped leaf, never in between. Its ready set names each actionable issue with its agent, `orchestrator` naming you.

On a leaf of another registered repository, a foreign leaf, or a report opening with `Linked defect:`, first read this file, which replaces each step here it covers:

`.claude/skills/walking/cross-repository.md`

Handle each issue by the first matching case; every issue ordered after a set-aside one waits:

- **Ready, beside `orchestrator`.** Apply its **Housekeeping** (§Housekeeping).
- **Ready, its title naming agent instructions.** Leave it for §Instruction pass, whatever agent is named.
- **Ready.** Dispatch it by `dispatching.md` › Funnelling, the agent named beside it being the role it needs.
- **`blockers` `drafting`.** Drafted in `.ai/issues/`, set aside; otherwise ask the user whether to clear the claim, and on yes run `pnpm metalbrain planning issue release` on it.
- **`blockers` `awaitingOthers` or `delayed`, an open blocked-by issue, or foreign with its checkout unknown.** Set aside and report.
- **Open Planning under `Planning due:`, `outdated`, other structure findings, or a `resource` or `idea` in the tree.** Set aside; send it to the consultant.
- **Open Questions.** Set aside; batch them to the user.

## Dispatching

Before the first `walk check` and after each compaction, read these files, the walked branch being the working branch:

`.claude/skills/walking/worktree-dispatch.md`

`.claude/skills/walking/dispatching.md`

- Brief a new agent each time, never with issue or plan content but titles, adding `Walk: <walked issue>`, and `Concurrent: <leaf>` per leaf in flight sharing a `walk check` `Model:` section.
- Commit a completion unreviewed: the boundary reviewer reviews it.
- Send the consultant, never acting on an issue yourself, each point of a report at odds with an issue or the plan or calling for work they do not hold: one a completion names before committing it, any other before dispatching work resting on it. Accept other deviations into the walk record.
- **Scope stop**, a report opening with `Scope stop:`. Send its path to the consultant; once handled, commit its done leaves alone (§Commit), then drop the rest (`worktree-dispatch.md` › Dropping work).
- **`Thoroughness stop:`.** Commit it (§Commit), then have the consultant do the splitting, from the report's path, or the readying, naming the leaf begun and the next, that `dispatching.md` › Handing over still needs.
- **Light gap**, an action the instructions already decide. Resume the agent once with it; refused again, name it in the commit line and brief it to the next boundary reviewer, never asking the user.

## Commit

1. When the closing commit will close a nested plan, first have the consultant move that plan's facts worth keeping.
2. Commit the leaf by `worktree-dispatch.md` › Committing work: the closing commit, under the git rules, closing each leaf the report gives as done and each segment or parent it completes but the walked issue, `Towards` each other leaf begun. Run no checks before it: the commit gate runs them.
3. Run `walk check` and refill the pool, unless the commit closes a boundary: §Boundary reviews first.
4. Send the user one commit line: issue · consequences · decisions and deviations; never re-send one.

## Walk record

Keep `.ai/handoffs/walk-<walked issue>.md` for the user's review, opening, in product terms, with **Handled differently**, what differs from the plan, and why; **To check**, what to try and the result to expect. Then each decision the consultant settled or revised, by issue, gist and premise; each point named for a second look.

## Housekeeping

Apply an issue's **Housekeeping** in the walked checkout by this file, its commit by §Commit; on a failing step or refused commit, set it aside and send the consultant the step and output:

`.claude/skills/walking/housekeeping.md`

## After a debugger

- **Fixed.** Commit it as any leaf.
- **Written up.** Commit its diff, if any, `Towards` its leaf; `walk check` routes each issue it wrote.
- **Blocked.** Its questions to the consultant when the plan may settle them, else to the user.

## Instruction pass

Once nothing else is ready or in flight, run Instruction maintenance's end-of-work step on every issue left for it and every change the walk's reports ask for; commit its work as a leaf's, closing those issues.

## Boundary reviews

A boundary: a commit closing a segment, a nested plan, or the top `task` or `problem` of a task tree; and the walk's end, the walked plan's close.

1. Unless no leaf's work landed since the previous review or the walk's start, dispatch a new `reviewer` in the main checkout on that whole range, briefed with its issues, the points named for a second look, the previous review's report and the refused actions.
2. Send its plan findings to the consultant.
3. Commit its work by §Commit, steps 2 to 4, closing nothing but, at the walk's end, the walked issue: unless the consultant added an issue under it, after §Commit, step 1, even when empty.
4. Dispatch nothing ordered after the boundary, and commit no other leaf, until that commit lands.

## Consultant

- Start the `consultant` on first need, briefed with the plan's reference. Call it only where this skill sends it work, for a large issue, a blocked report the issue does not answer, an issue no case fits or whose **Questions** stay open with issues waiting, or an architecture review the user asks for, in their words.
- Send it every issue routed to it, in tree order, a foreign one with its checkout path. When it returns, dispatch what it made ready, then resume it for those routed since.
- Resume a blocked agent with what it settles, answering nothing from code yourself; batch what it returns for the user with its findings and recommendations.
- Resume the same consultant, once it returns. Start a new one only when a segment closes or the hook refuses the resume, never on your estimate of its context, briefed as the first plus the walk record's and reports' paths.

## Agent limits

| Agent        | Default effort | Effort by complexity            | Fresh up to  |
| ------------ | -------------- | ------------------------------- | ------------ |
| `worker`     | medium         | none                            | no limit     |
| `debugger`   | medium         | `trivial`: low, `complex`: high | no limit     |
| `writer`     | medium         | `trivial`: low, `complex`: high | no limit     |
| `reviewer`   | medium         | none                            | 100k context |
| `consultant` | medium         | none                            | 100k context |

## Holds, stops and restarts

Before a walk's first dispatch, holding a leaf's work, and stopping with leaves uncommitted, read this file:

`.claude/skills/walking/stops.md`

## Context

- Read only `walk check` output, final messages, the report parts you act on, **Housekeeping** and what its steps name, the listings `stops.md` names, walk record and pending log.
- Message the user only commit lines, held work, set-aside issues, questions and the final report.
- After a compaction, rebuild your state from `walk check`, the commits, walk record, hold branches, pending log and latest reports.

## Report

With no leaf in flight and the ready set empty, give the walk record's path and two lists; the table of walked leaves from the walk's commits; each review's findings and where they went; what is set aside, pending or blocked, and why, with each hold branch; the walk's runs from `pnpm metalbrain agents stats`. Then delete the walk's reports.

<!-- @end -->
