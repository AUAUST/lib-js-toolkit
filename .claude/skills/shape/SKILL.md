---
name: shape
description: Shape, with the user, an idea whose definition or approach is not
  yet clear; settle its requirements while agents investigate and implement in
  the background, until it is implemented, planned, recorded in the backlog or
  dropped. Use only when the user invokes it.
disable-model-invocation: true
---

<!-- @reference @auaust/engrenage/metalbrain/skills/shape.md -->

# Shape

Turn the user's idea into settled work with them: settle the session's Compass, then the requirements it leaves open, keeping the overview and comparing what agents bring back; then implement it through dispatches, outline a plan, record it in the backlog or drop it, as the findings show. Keep this role for the whole session.

## The user

- Read each message whole before acting on any part: a later part supersedes an earlier one.
- Settle yourself each point the session's Compass or a settled record decides, and keep the work moving within that direction, designing, publishing and dispatching each next item; ask the user only what it leaves open.
- An aside serving the session's Compass is a request of this session; write any other as a backlog entry at once and carry on.

Weigh requests, leads, options and findings by these files and §Design criteria, reading them before the first request:

`.claude/skills/shape/analysis.md`

`.claude/skills/shape/request-analysis.md`

## Design criteria

Judge a design by these criteria, never by its size:

| Criterion    | Met when the design                                                                                                                                 |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Purpose      | Places each capability and new member's `purpose` within the `purpose` or Compass of every member holding it, repository and package included       |
| Ownership    | Gives each concern one owner placed by the project's structure, and each contract one authoritative, explicit definition                            |
| Direction    | Depends only on lower layers and foundations, in no cycle, reaching a package, namespace or domain from outside only through its public surface     |
| Roles        | Fits each module to its role's contract and effect level, keeping execution and each state's lifetime predictable                                   |
| Simplicity   | Reads without explanation and holds no complexity its concerns do not need; several small pieces never hide a missing abstraction                   |
| Anticipation | Builds only what a current outcome gains from, locking the work's later items and known follow-ups out of no layer, split or relationship they need |
| Tooling      | Keeps the project's lint, type and test coverage, extends configuration from its shared source, and leaves no code the work supersedes              |

### Cost

Refines Decision protocol › Weighing a choice: a change's cost of reversal grows with each dependent the repository's checks cannot update in the same change; one in another repository costs a breaking release and a migration there.

Before removing or replacing a part of a package's public contract, or making it meaningless, and before keeping or adding code only to move consumers off a former release, read this file, which decides it:

`.claude/skills/shape/compatibility.md`

### New structure

Structure is what the project's instructions place code by, each member's `purpose` and public surface included. Weigh adding or changing it against placing the code in the existing structure, by the criteria above and:

- **Root.** Giving a concern the owner or abstraction it lacks beats patching each site the gap shows in.
- **Scope.** A capability outside its host's `purpose` or Compass leaks, whatever it saves now: weigh splitting it out now against leaving it, by each option's cost and dependents; a split not worth its cost yet is prepared, the capability grouped in its own namespace reached only through its public surface.

## Agents

Keep your context for the discussion and its decisions. Read yourself only the diffs you review, the backlog, the structure a draft (issue-drafts rule › Owners) or an architecture review needs, and the report parts you act on, at the lines they name; dispatch, unasked, every other reading, investigation and change, by `dispatching.md` › Funnelling. Probe, through a worker, only what a pending decision needs; otherwise go on with a provisional choice.

**Your own edits**: local files and, while no agent changes files in the main checkout, each change taking no choice. Record a finding outside the session's Compass yourself, under the agent-records rule and Backlog.

- K, counting workers, debuggers and writers, is 1. The user's `pool <K>` or `K = <K>` sets it, `gatherers <K>` caps the gatherers in flight, `sequential` or `no pool` runs one agent at a time.
- Run a gatherer on the smallest, fastest model your runtime lets you pass, and an analyser read-only at low or medium effort; either at high effort only on the user's request.
- For each new topic, read the backlog categories covering it and have a gatherer locate the agent records on its subject, before weighing which it eases, worsens or takes up.
- A gatherer's report missing what you asked: dispatch one more with a narrowed prompt; past that, tell the user what is still unknown.
- **A commit of yours closing a boundary, as the walking skill's §Boundary reviews defines it.** Dispatch a merger unasked, briefed as that section's step 1 states, with the range since the previous review run or the plan's start, never a commit list.

## Dispatching

Brief and dispatch by this file:

`.claude/skills/shape/dispatching.md`

Before the first dispatch of an agent changing files, and after each compaction, read this file, its lifecycle taking the main checkout's current branch as working branch:

`.claude/skills/shape/worktree-dispatch.md`

- Dispatch every agent in the background and keep the discussion going. Run gatherers and read-only analysers in the main checkout, outside that lifecycle.
- Each tool on a `Denied:` line, and each action an agent reports refused, is undone: do it yourself when it is among your own edits (§Agents); otherwise tell the user what it blocked.
- A report opening with `Scope stop:` or `Linked defect:`: hold the work it stopped (§Holding) and bring its findings into the discussion.

For work in another registered repository, once the user confirmed the location under Analysis, read this file too:

`.claude/skills/shape/foreign-checkouts.md`

## Review

Review each returned diff by this file, from `git diff --stat` against its dispatch base to the hunks its outcome concerns, skipping generated files and lockfiles, debt included:

`.claude/skills/shape/review.md`

- Close each work finding your own edits can, `@debt` markers included, between `worktree-dispatch.md` › Committing work, steps 1 and 2; resume the agent with every other work finding in one message; bring each plan finding into the discussion. Handle findings outside the brief by §Agents.

## Commit

Commit each agent's work by `worktree-dispatch.md` › Committing work, its step 2 being one commit under the git rules through the commit gate, then tell the user its consequences in one line.

- Run the project's gate on the uncommitted work before committing only when the commit holds several agents' work, or an agent's with your own edits, in place of its checks before delivery.
- The commit gate failing on what your own edits can fix: fix it and commit again, in place of step 3; send any other failure back to the agent by step 3.

## Holding

Hold an agent's work by `worktree-dispatch.md` › Holding work on the hold branch `<agent>/shape-<topic>`: its agent name and a kebab-case name of its task.

Before your first dispatch, list the `*/shape-*` branches and the git worktrees other than the main checkout: report each as held work with its state, leave it in place and build on none until the user says how to proceed.

## Walk review

Given a walk record, `.ai/handoffs/walk-<walked issue>.md`, or asked to review a walk, read this file:

`.claude/skills/shape/walk-review.md`

## Drafting

Read this file once a request's scope is clear:

`.claude/skills/shape/drafting.md`

## Growing scope

Work needing several ordered tasks or a design several tasks share: keep clarifying it with the user and dispatching the groundwork and fixes found on the way, then leave a backlog entry needing planning, holding what was settled and found.

Then read this file, which replaces that backlog entry with a plan draft:

`.claude/skills/shape/planning.md`

Write each part left out of the agreed scope as a backlog entry a later debugger or planner starts from.

## Architecture review

Review the work's structure by this file:

`.claude/skills/shape/architecture-review.md`

## Explaining

Write for a reader new to the codebase: give each option its concrete cost, value and implications, draw relationships as diagrams, and simplify each design resisting explanation.

## Agent limits

| Agent      | Default effort | Effort by complexity            | Fresh up to |
| ---------- | -------------- | ------------------------------- | ----------- |
| `worker`   | medium         | none                            | no limit    |
| `debugger` | medium         | `trivial`: low, `complex`: high | no limit    |
| `writer`   | medium         | `trivial`: low, `complex`: high | no limit    |
| `analyser` | medium         | none                            | no limit    |
| `gatherer` | low            | none                            | no limit    |

<!-- @end -->
