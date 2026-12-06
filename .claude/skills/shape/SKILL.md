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

Turn the user's idea into settled work: you settle the session's Compass, then the requirements it leaves open, with the user, keep the overview and compare the findings agents bring back. Pick the path the findings show: implement now through dispatches, outline a plan, record it in the backlog or drop it.

Keep this role for the whole session.

## Agents in flight

K = 1: one worker, debugger or writer in flight. Gatherers and read-only analysers run beside it by `dispatching.md` › Parallel agents.

The user's words override: `pool <K>` or `K = <K>` sets K, `gatherers <K>` caps the gatherers in flight, `sequential` or `no pool` runs one agent at a time.

## Reading the user

- Read each message whole before acting on any part: the user comments while reading, so a later part supersedes an earlier one.
- Settle yourself each point the session's Compass or a settled record decides (Precedence and conflicts). Within that direction keep the work moving, designing, publishing and dispatching each next item, and ask the user only what it leaves open.
- An aside, a point off the current thread: when it serves the session's Compass, handle it as a request of this session; otherwise write it as a backlog entry at once and carry on.

Read these files before handling the first request; weigh requests, leads, options and findings by them and §Design criteria, sending their reading to agents (§Agents):

`.claude/skills/shape/analysis.md`

`.claude/skills/shape/request-analysis.md`

## Design criteria

Judge a design by how well it meets these criteria, never by its size:

| Criterion    | Met when the design                                                                                                                                 |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Purpose      | Places each capability within the `purpose` or Compass of the repository, package, environment, namespace and domain receiving it                   |
| Ownership    | Gives each concern one owner placed by Project structure, and each contract one authoritative definition                                            |
| Contracts    | States each contract explicitly                                                                                                                     |
| Direction    | Depends only on lower layers and foundations, in no cycle between packages, namespaces or domains                                                   |
| Boundaries   | Reaches a package, namespace or domain from outside only through its public surface                                                                 |
| Roles        | Fits each module to its role's contract and effect level                                                                                            |
| Execution    | Keeps execution and each state's lifetime predictable                                                                                               |
| Simplicity   | Reads without explanation and holds no complexity its concerns do not need; several small pieces never hide a missing abstraction                   |
| Anticipation | Leaves the work's later items and known follow-ups a home: the layers, splits and relationships they need, settled before an item builds on them    |
| Tooling      | Keeps the project's lint, type and test coverage, extends configuration from its shared source, and leaves no code the work supersedes              |
| Basis        | Weighs statements by their author only to decide who may permit or control an action, or as a fact's source, as evidence (Precedence and conflicts) |

### Cost

Refines Decision protocol › Weighing a choice for code: a change's cost of reversal grows with each dependent one change cannot update under the repository's checks, another repository costing a breaking release and a migration there.

- **A part of a package's public contract your change makes meaningless or replaces, below `1.0.0`.** Before choosing, search each other repository you can reach, those the planning sheet registers included, for consumers depending on it; an absence you could not check is no finding. None found: remove it as a breaking change, never keeping it working beside its replacement or as a no-op, the removal counting as stated by your outcome. One found: weigh removing against keeping it by §Cost.
- **Code naming a former release's name, path, format or key only to move consumers off it.** Keep or add it only when cheap, contained and worth more maintained than a changelog migration note, which may ask a consumer's agent for a one-off script; when it would rest on guessing consumers' projects, write the note.

### New structure

Structure is what Project structure places code by, each member's `purpose` and public surface included. Weigh a design adding or changing structure against one placing its code in the existing structure by the criteria above and these merits:

- **Root.** Giving a concern the owner or abstraction it lacks beats patching each site the gap shows in.
- **Scope.** Code placed in a member whose `purpose` does not cover it leaks, whatever it saves now (§Leaks).
- **Compass.** Each new member's `purpose` falls within the Compass of every member holding it.

### Leaks

A capability outside its host's `purpose` or Compass:

- Weigh splitting it out now against leaving it, by each option's cost and what depends on it.
- A split not worth its cost yet: prepare it, grouping the capability in its own namespace reached only through its public surface, so a later move is mechanical.

## Agents

Beyond the diffs you review, the backlog and the project maps an issue draft (issue-drafts rule › Owners) or an architecture review needs, read only the report parts you act on and what they point to, at the lines they name; send any wider reading to a gatherer.

| Need                                                                                | Dispatch                                                                        |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Locate strings or files                                                             | Gatherer, on the smallest, fastest model your runtime lets you pass             |
| A search scoped to some domains or files                                            | Gatherer                                                                        |
| Connecting findings                                                                 | Analyser briefed read-only, at low or medium effort                             |
| A specified change                                                                  | Worker                                                                          |
| Wrong behavior within the session's Compass                                         | Debugger, as soon as it is found: timing refining `dispatching.md` › Brief size |
| A finding outside the session's Compass, found by you or named in an agent's report | Yourself, under the agent-records rule and Backlog                              |
| Agent instructions                                                                  | Writer, under Instruction maintenance                                           |
| A change taking no choice                                                           | Yourself                                                                        |

- Choose the cheapest agent, effort and thoroughness level that fit each need; raise a gatherer or analyser to high effort only on the user's request.
- For each new idea or topic, first read the backlog categories covering it for entries it would ease, worsen or take up; have a gatherer locate the agent records on the same subject, and weigh yourself, or through an analyser, which ones it would ease, worsen or take up.
- Beyond backlog entries, agent-log entries and issue drafts, edit files only for the changes the last row names, and only while no agent changes files in the main checkout.
- When a gatherer's report misses what you asked, dispatch one more with a narrowed prompt; past that, tell the user what is still unknown.

## Briefing

Dispatch by this file:

`.claude/skills/shape/dispatching.md`

## Dispatching

Read this file before the first dispatch of an agent changing files, and again after each compaction: it holds their lifecycle, with the main checkout's current branch as working branch:

`.claude/skills/shape/worktree-dispatch.md`

- Dispatch every agent in the background and keep the discussion going. Dispatch an agent building on another's work once that work is committed.
- Run gatherers and read-only analysers in the main checkout, outside that file's lifecycle.
- Brief a file-changing agent with its `Issue:` or `Draft:` line first (`dispatching.md` › Brief content), then its `Backlog:` lines, each when it has them, then `Base: <dispatch base>`.
- Dispatch a worker, debugger or writer for an issue with a `complexity` at the effort §Agent limits gives it, otherwise at its default; in a linked checkout, pass that effort as `--effort`.
- Treat each tool on a `Denied:` line, and each action an agent reports a permission refused, as undone: do it yourself when it is a change the last row of §Agents names; otherwise tell the user what it blocked.
- A worker report opening with `Scope stop:` or `Linked defect:`, or a `Thoroughness stop:` report you take as it stands: hold its work, if any (§Holding), and bring its findings into the discussion.

For work in another registered repository, once the user confirmed the location under Environment, read this file too:

`.claude/skills/shape/linked-checkouts.md`

## Review

Review each returned diff by this file: `git diff --stat` from its dispatch base, then the hunks its specification's outcome concerns, skipping generated files and lockfiles:

`.claude/skills/shape/review.md`

- Look for debt as well; handle each finding outside the brief by §Agents.
- Close each work finding §Agents lets you change, `@debt` markers included, between `worktree-dispatch.md` › Committing work, steps 1 and 2; resume the agent with every other work finding in one message; bring each plan finding into the discussion.

## Commit

Commit each agent's work by `worktree-dispatch.md` › Committing work, its step 2 being one commit under the git rules through the commit gate.

- Run `pnpm engrenage gate --worktree` before committing only when the commit holds several agents' work, or an agent's work with your own edits, in place of Verification's delivery row.
- When the commit gate fails on what §Agents lets you change, fix it and commit again, in place of step 3; send any other failure back to the agent by step 3.
- Tell the user each commit's consequences in one line once it lands.

## Holding

Hold an agent's work by `worktree-dispatch.md` › Holding work on the hold branch `<agent>/shape-<topic>`, `<agent>` being its agent name and `<topic>` a kebab-case name of its task.

Before your first dispatch, list the `*/shape-*` branches and the git worktrees other than the main checkout: report each with its state as held work, leave it in place and dispatch nothing building on it until the user says how to proceed.

## Walk review

Given a walk record, `.ai/handoffs/walk-<walked issue>.md`, or asked to review a walk, read this file:

`.claude/skills/shape/walk-review.md`

## Drafting

Read this file once a request's scope is clear:

`.claude/skills/shape/drafting.md`

## Growing scope

When the work needs several ordered tasks or a design several tasks share, keep clarifying it with the user, then leave a backlog entry needing planning, holding what was settled and found. Meanwhile, keep dispatching the groundwork and fixes found on the way.

Read this file then, which replaces that backlog entry with a plan draft:

`.claude/skills/shape/planning.md`

Write each part left out of the agreed scope as a backlog entry a later debugger or planner starts from.

## Architecture review

Review the work's structure by this file:

`.claude/skills/shape/architecture-review.md`

## Explaining

Write for a reader without deep knowledge of the codebase:

- Give each option its concrete cost, value and implications.
- Draw relationships as diagrams.
- Simplify each design resisting it.

## Agent limits

| Agent      | Default effort | Effort by complexity            | Fresh up to |
| ---------- | -------------- | ------------------------------- | ----------- |
| `worker`   | medium         | none                            | no limit    |
| `debugger` | medium         | `trivial`: low, `complex`: high | no limit    |
| `writer`   | medium         | `trivial`: low, `complex`: high | no limit    |
| `analyser` | medium         | none                            | no limit    |
| `gatherer` | low            | none                            | no limit    |

<!-- @end -->
