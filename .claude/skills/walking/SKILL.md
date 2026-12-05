---
name: walking
description: Walk a planned tree of GitHub issues in order, dispatching each
  leaf to a worker or debugger, then reviewing and committing it. Use only when
  the user asks to walk an issue tree.
disable-model-invocation: true
---

<!-- @reference @auaust/engrenage/metalbrain/skills/walking.md -->

# Walking

Walk an issue tree in the main session: route each issue by the handling table, have each leaf implemented and reviewed, commit it and report. You own sequencing, routing, commits and applying issues' **Housekeeping** (§Housekeeping); you design and implement nothing.

## Modes

The walk request sets them:

| Request words                                                 | Effect                                                            |
| ------------------------------------------------------------- | ----------------------------------------------------------------- |
| `pool <K>` or `K = <K>`                                       | K leaves in flight; 1 when unset                                  |
| No depth, `depth 0` or `depth 1`                              | Plan depth 1: nested plans are set aside                          |
| `depth <n>`; `and direct children` or `and child plans` for 2 | Plan depth n: the walked plan and the plans n − 1 levels below it |
| `deep`, `deeply` or `traverse`                                | Plan depth `all`: every plan below the walked one                 |

With `autonomous` in the request, no user answers: read this file before the first `walk check` and again after each compaction:

`.claude/skills/walking/autonomous.md`

## Flow

```
walk check ──► route the ready set (§Handling table)
  │
  ├─ Housekeeping ──► apply it (§Housekeeping) ──► closing commit ──► walk check
  │
  └─ leaf ──► dispatch (§Dispatching) ──► agent report
                 ├─ blocked ──► consultant ──► resume the agent
                 ├─ deviation or discovery ──► consultant ──► rejected: resume the agent · asked: wait for the answer · accepted: completion
                 ├─ thoroughness stop ──► handover commit ──► consultant splits the rest ──► walk check
                 ├─ scope stop ──► consultant settles it ──► drop the leaf's work ──► walk check
                 └─ completion ──► closing commit (§Commit) ──► commit line
                                      ├─ closes no boundary ──► walk check
                                      └─ closes a boundary ──► merger (§Boundary reviews) ──► plan findings to the consultant ──► boundary commit ──► walk check
```

## Handling table

Run `pnpm metalbrain planning walk check <n> --depth <plan depth>` on the issue the user names: at the start, and after each commit, consultant return, debugger write-up and drop of a leaf's work, never in between. It reports the ready set, every issue actionable in turn within the plan depth, each `task` and `problem` with the agent its shape sends it to, `worker`, `debugger`, or `orchestrator` (you) when it holds **Housekeeping**; and the next issue, or `Next: none, walk finished` once the walked issue is closed. It exits 1 only on a stuck walk: the walked issue open with an empty ready set.

A leaf is an issue a row of the table below dispatches to a worker or a debugger; a foreign leaf, one of another registered repository. On a foreign leaf or a worker report opening with `Linked defect:`, first read this file, which replaces each step of this skill it covers:

`.claude/skills/walking/cross-repository.md`

Handle each issue by the first matching row; the `complexity` row applies on top of the row that dispatches. Every issue ordered after a set-aside one waits: keep walking the rest.

| Issue                                                                                    | Walker                                                                                                                                        |
| ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Closed, or closed by an unpushed commit                                                  | Skip                                                                                                                                          |
| A nested `plan` past the plan depth                                                      | Set aside: walked on its own                                                                                                                  |
| Open sub-issues                                                                          | Walk them in order, a `segment`'s in any order, handling the issue's own check findings by the rows below without stopping; then its own work |
| `plan` or `segment` with no open sub-issue                                               | Closes with its last leaf's commit; the walked issue with §Boundary reviews' walk-end commit instead                                          |
| `blockers` `drafting`, with `.ai/issues/<n>.draft.md` present                            | Set aside: it is being planned                                                                                                                |
| `blockers` `drafting`, with no local draft                                               | Ask the user whether to clear the claim and walk it; on yes, run `pnpm metalbrain planning issue release <n>` and handle it by the next rows  |
| `blockers` `awaitingOthers` or `delayed`, or an open blocked-by issue                    | Set aside and report                                                                                                                          |
| Check findings for **Steps** or `Checkpoint:` lines                                      | Set aside, never sent to the consultant; report it as a Steps-migration breakage, which the planning skill's Steps sweep converts             |
| Open **Planning**, `blockers` `outdated`, or other check findings for its structure      | Set aside; send it to the consultant, open **Planning** once `walk check` lists it under `Planning due:`                                      |
| Open **Questions**                                                                       | Set aside; batch the questions to the user                                                                                                    |
| Foreign `task` or `problem` whose repository `pnpm engrenage link` lists no checkout for | Set aside and report                                                                                                                          |
| `walk check` names `orchestrator` beside it in the ready set                             | Apply its **Housekeeping** yourself (§Housekeeping)                                                                                           |
| `task` or `problem`                                                                      | The agent `walk check` names beside it in the ready set; foreign, through `cross-repository.md`                                               |
| `complexity` set                                                                         | Dispatch at the effort §Agent limits gives the agent for that `complexity`; with none given, pass no effort                                   |
| `resource` or `idea` in a tree                                                           | Never dispatched; report it to the consultant                                                                                                 |

`priority` never reorders a tree: order states dependencies.

## Dispatching

Before the first `walk check`, and again after each compaction, read this file: it holds the lifecycle of each leaf's agent and boundary merger, dispatched under it with the walked branch as its working branch:

`.claude/skills/walking/worktree-dispatch.md`

Read this file with it:

`.claude/skills/walking/dispatching.md`

- Keep up to K leaves of the ready set in flight.
- Dispatch every leaf to a new agent.
- Brief a leaf's agent with `Issue: <owner>/<repo>#<n>` as the first line, then `Walk: <owner>/<repo>#<walked issue>`, then `Base: <dispatch base>`, then one `Concurrent: <owner>/<repo>#<n>` line per leaf in flight sharing a contract with it, then its `Report:` line when `dispatching.md` › Reports gives it one, then its `Thoroughness:` line. Never paste issue or plan content: the agent reads it itself.
- Two leaves share a contract when their `walk check` `Model:` lines name a common section.
- Commit a completion without reviewing it: the boundary merger reviews it (§Boundary reviews).
- Send the consultant, never following or rewriting the issue yourself, each deviation, discovery for sibling work or the plan, finding against a fact or premise the plan or its issues state, and suspected mismatch between an issue and what its plan means: one a completion names before committing it, any other before dispatching work resting on it.
- Send a scope stop, a worker report opening with `Scope stop:`, to the consultant by its report's path. Once the consultant has handled the issue, drop the leaf's work under `worktree-dispatch.md` › Dropping work instead of resuming the agent, then run `walk check`, which routes the issues it edited to new agents.
- A leaf's thoroughness stop, in place of the successor `dispatching.md` › Thoroughness levels dispatches: commit its work as a handover commit (§Commit).
- Treat a report that leaves a light gap, an action the instructions already decide, as a completion, even when worded as a blocked report or a question: resume the agent once with it. When a permission refuses the action again, name it in the commit line and brief it to the next boundary merger. Never ask the user about it.

## Commit

1. When the closing commit will close a nested plan, first send that plan to the consultant to move its facts worth keeping, and go on once it returns.
2. Commit the leaf by `worktree-dispatch.md` › Committing work, its commit being the closing commit: made under the project's git rules, closing the issue and every segment or parent it completes but the walked issue. Run no checks before it, in place of Verification's delivery row: the commit gate runs them.
3. Once the closing commit exists, run `walk check` and refill the pool, except when the commit closes a boundary: §Boundary reviews runs first, and what is ordered after it waits.
4. Send the user one commit line: issue · consequences · decisions and deviations. Never re-send an earlier line or the table: the final report rebuilds it from the commits.

A handover commit, after a thoroughness stop: steps 2 to 4, with `Towards #<n>` for the issue instead of closing anything.

## Walk record

Keep `.ai/handoffs/walk-<walked issue>.md` for the user's review once the walk ends, adding each item as it arises. It holds what that review needs beyond the commits: each decision the consultant settled or revised, with its premise and alternative and, revised, the premise the finding defeated; each finding against a premise or fact and each suspected mismatch a report raised, with where it went; each accepted deviation; each fact worth knowing the walk revealed.

## Housekeeping

Apply an issue's **Housekeeping** in the walked checkout, a foreign one's by `cross-repository.md` › Housekeeping, by this file:

`.claude/skills/walking/housekeeping.md`

- Its commit: §Commit, the steps' changes standing for the leaf's work; a commit the gate refuses stops you as a failing step does.
- Handing it back: set it aside and send it to the consultant with the step and output that stopped you.

## Holding a leaf

Hold the work of a leaf's agent or a boundary merger, the leaf here, by `worktree-dispatch.md` › Holding work, on the hold branch `<agent>/issue-<n>` for a leaf, `<agent>` being `worker` or `debugger`, or `merger/review-<walked issue>` for a boundary merger. Until the user says how to proceed, dispatch neither a held leaf nor the issues ordered after it, which `walk check` still reports ready, nor, for a held boundary merger, anything ordered after its boundary; refill the pool with the rest.

## After a debugger

| Its outcome | Next                                                                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Fixed       | Commit it as any leaf                                                                                                                 |
| Written up  | Commit its diff, if any, as a handover commit (§Commit), whose `walk check` routes each issue it wrote; without one, run `walk check` |
| Blocked     | Send its questions to the consultant when the plan may settle them, otherwise to the user                                             |

## Boundary reviews

A boundary: a commit closing a segment, a nested plan, or a `task` or `problem` with sub-issues whose parent is neither, the top of its task tree; and the walk's end, the walked plan's close. Mergers run only there, never per leaf:

1. Dispatch a new merger under the merging skill in the main checkout, once per boundary commit, briefed as its §Brief states, with the range since the previous review run or the walk's start; skip it when no leaf's work landed in that range. Commit no other leaf's work until step 3's commit lands.
2. Send its plan findings to the consultant.
3. Commit the merger's work, its fixes and the backlog entries it added, when it holds any, by §Commit steps 2 to 4, the merger standing for the leaf's agent and the commit closing nothing but, at the walk's end, the walked issue; its other records follow git rules › Commits. At the walk's end, unless the consultant added an issue under the walked issue, first send a walked plan to the consultant as §Commit step 1 states, then let that commit, empty when nothing changed, close the walked issue.
4. Dispatch nothing ordered after the boundary until that commit lands.

In each linked checkout holding foreign leaves, run steps 1–3 as well, by `cross-repository.md` › Boundary reviews.

## Consultant

- Start the `consultant` subagent on first need, briefed with the plan number; resume it under §Resumed agents.
- Call it only where this skill sends it work, for a blocked report the issue's text does not answer, an issue no row fits or whose **Questions** the user leaves open while issues ordered after it wait, or an architecture review the user asks for, sent as the user worded it. Resume a blocked agent with what it settles; answer nothing from code yourself.
- Send it the issues the handling table routes to it, in tree order, with each foreign issue's linked checkout path. In that message and each resume for pending ones, name the pool's free slots, at least one, and `no leaf in flight` when none is: both bound its run. When it returns, dispatch the issues it made ready not already in flight, then resume it for the pending ones, adding those routed to it since.
- Send a blocked report arriving while the consultant runs to it at once where the client delivers messages to a running agent, otherwise once the consultant returns.
- Batch what it sends back to the user with its findings and recommendations.

## Resumed agents

- Resume the consultant through the client's messaging or resume tool instead of starting a new one.
- Start a new consultant instead when a segment closes, or once its context exceeds its agent's **Fresh up to** in §Agent limits. A hook refuses such a resume: on a refusal, start a new one as below, never retrying the resume.
- Brief a new consultant as the first one was briefed, adding the path of the previous one's last report.

## Agent limits

| Agent        | Default effort | Effort by complexity            | Fresh up to  |
| ------------ | -------------- | ------------------------------- | ------------ |
| `worker`     | medium         | none                            | no limit     |
| `debugger`   | medium         | `trivial`: low, `complex`: high | no limit     |
| `merger`     | medium         | none                            | 100k context |
| `consultant` | medium         | none                            | 100k context |

## Stops and restarts

- Stopping with leaves not committed: stop by `worktree-dispatch.md` › Stopping, on the hold branches §Holding a leaf names.
- Starting a walk, before the first dispatch: list the `worker/issue-*`, `debugger/issue-*` and `merger/review-*` branches, the git worktrees other than the main checkout, and a leaf's work in the main checkout: commits and uncommitted changes a stop record ties to a leaf. Hold such main-checkout work by `worktree-dispatch.md` › Holding work, steps 1–2, on the hold branches §Holding a leaf names. Handle a branch for an issue `walk check` reports ready, a review branch, and the work just held as held leaves: report each by `worktree-dispatch.md` › Holding work, step 3, and wait as §Holding a leaf states. Report each worktree holding commits or changes beyond the walked branch with its path, as held work, and leave it in place.
- Linked checkouts: `cross-repository.md` › Walk start extends the walk-start step, and › Holding and dropping covers holding a foreign leaf.

## Context

Every turn re-reads your whole context, and a long walk outgrows it.

- Read only `walk check` output, agents' final messages and the report parts you act on, an issue's **Housekeeping** with the files and output its steps name, the listings §Stops and restarts names, the walk record, and the pending log; never plans, diffs or code.
- Make the commands of one step one call, chained with `&&` so a failure stops the rest: a leaf's record stash, cherry-picks and apply; its log entries' adds and commit; its worktree removal and the next `walk check`.
- Message the user only with the commit lines, held work, set-aside issues and questions your mode allows, and the final report: no progress or status messages.
- Keep only the latest report path of each consultant and merger; rebuild everything else after a compaction from `walk check`, the walk's commits, the walk record, the held leaves' branches and the pending log.

## Report

End once no leaf is in flight and the ready set is empty, at the end of the tree or with every remaining issue set aside, with:

1. The table of walked leaves, rebuilt from the walk's commits.
2. Each merger run's findings and where each went.
3. What is set aside, pending or blocked, and why, with each held leaf's branch.
4. The walk's agent runs from `pnpm metalbrain agents stats`, when the client records them.
5. The walk record's path.

<!-- @end -->
