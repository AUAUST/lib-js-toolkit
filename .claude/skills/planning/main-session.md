<!-- @reference @auaust/engrenage/metalbrain/skills/planning/main-session.md -->

# Main session

`planning §…` names the planning skill's sections, a bare `§…` this file's.

## Requests

- **A code change.** Write it into the issue owning it.
- **A Compass or `purpose` the user confirms.** Apply it now where its owner states it.
- **Agent instructions for changes the plan makes.** One item ordered last, as Writing sets, the behavior wanted under **Done when**.

## Outer pass

Lay the groundwork in breadth, the plan, the tree and each item's **Context**, enough for a planner or the walk's consultant to deepen each item alone. Keep your context for the design and the user: send the wide reading and record sweeps of steps 2 and 3 to gatherers and an analyser, unasked, by this file:

`.claude/skills/planning/dispatching.md`

1. **Compass.** Settle the plan's **Compass** with the user (`request-analysis.md` › Compass) and state what done means for the whole plan; create the plan issue once the user confirms it.
2. **Load.** The open-issue index (issue-drafts rule › Filing), the structure the Compass needs (issue-drafts rule › Owners), and the backlog categories and agent records it touches.
3. **Implications.** The domains and patterns in code (`issue-tree.md` › Reach), and the issues, backlog entries and agent records, the Compass touches, and how the plan relates to each: extends, supersedes, conflicts with or depends on it.
4. **Design.** The plan's **Facts**, **Leads**, **Done when**, Model sections and **Decisions** (issue-drafts rule › Bodies).
5. **Items.** Create, split, order and link each item once its need is settled: its header, its **Context** with the reach step 3 found, its **Prerequisites**, its **Done when**, and under **Planning** the design left to settle.
6. **Reconcile.** Extend an overlapping issue instead of creating one, mark duplicates, relate the issues the plan supersedes, and track the backlog entries it takes up.

Every reference the issues state exists; every path, name or shape they state of the code is verified, an explicit decision to change it, or under **Assumptions**.

## Waves

Then handle each item by the first matching row, and report each as ready, with its inner planner, or left under **Planning** with the items it waits on:

| Item                                                  | Handling                                                                                    |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| All its design rests on code another open item writes | Leave it under **Planning** for the walk's consultant (`issue-tree.md` › Deepening an item) |
| Provides or relies on a Model-section contract        | An inner planner (§Inner dispatch): it grounds the contract in code, outside this context   |
| Any other                                             | Deepen it yourself by `issue-tree.md` › Deepening an item                                   |

## Inner dispatch

Once the plan has no **Planning** or **Questions** and the user confirmed its **Compass**, each item states its **Context** and what is left under **Planning**, and every draft is published:

1. Dispatch a new `planner` on the items §Waves sends to one, by `dispatching.md` › Funnelling, in the background and in the main checkout, briefed `inner` with an `Issue:` line per item and the plan's reference; `pool <K>` from the user sets the inner planners in flight.
2. Settle the inner planners' questions and plan findings yourself (planning §Decisions and questions), raising to the user only those past your picture, and resume every inner planner whose item a decision, answer or plan change affects, each resume counting as a planner in flight.
3. Once every inner planner has reported, review the items they deepened under `issue-tree.md` › Readiness.

<!-- @end -->
