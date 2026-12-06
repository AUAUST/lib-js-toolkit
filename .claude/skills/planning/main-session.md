<!-- @reference @auaust/engrenage/metalbrain/skills/planning/main-session.md -->

# Main session

`planning §…` names the planning skill's sections, a bare `§…` this file's.

## Requests

Handle each request of the user by its kind:

| Request                                      | Handling                                                                                                                                |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Code change                                  | Write it into the issue owning it. Implement only when the user explicitly asks you to leave planning for that piece of work            |
| Agent instructions for the current structure | Apply now, under Instruction maintenance                                                                                                |
| A Compass or `purpose` the user confirms     | Apply now, where its owner states it (Compass section)                                                                                  |
| Instructions for a change not yet made       | Add the instruction change to the task making that change, in the form Writing sets for issues, its behavior wanted under **Done when** |

## Outer pass

Lay the groundwork in breadth: the plan, the tree, and each item's **Context** section, valid enough for a planner or the walk's consultant to deepen the item alone.

1. **Compass.** Settle the plan's **Compass** with the user (`request-analysis.md` › Compass), then state what done means for the whole plan. Create the plan issue as soon as the user confirms the **Compass**.
2. **Load.** Load the open-issue index (issue-drafts rule › Filing). Read the project maps the compass needs (issue-drafts rule › Owners), the backlog categories and the agent records covering what the compass touches.
3. **Implications.** Find everything in code, issues, the backlog and the agent records the compass touches and how the plan relates to each: extends, supersedes, conflicts with or depends on it.
4. **Design.** Write into the plan its **Facts**, **Leads**, **Done when**, Model sections and **Decisions** (issue-drafts rule › Bodies).
5. **Items.** Create, split, order and link each item as soon as its need is settled. Give it its header, its **Context** with the reach **Implications** found, its **Prerequisites**, its **Done when**, and under **Planning** the design left to settle.
6. **Reconcile.** Extend an overlapping issue instead of creating one, mark duplicates, relate the issues the plan supersedes, and track the backlog entries it takes up.

Every path, name and reference the issues state matches reality or is an explicit decision to change it.

## Waves

Then handle each item by the first matching row:

| Item                                                                      | Handling                                                                                                     |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| All its design rests on code another open item writes                     | Leave it under **Planning** for the walk's consultant (`issue-tree.md` › Deepening an item)                  |
| Over one agent's worth, or provides or relies on a Model-section contract | An inner planner (§Inner dispatch): it splits the item or grounds the contract in code, outside this context |
| Any other                                                                 | Deepen it yourself by `issue-tree.md` › Deepening an item                                                    |

Report each item as ready, with its inner planner, or left under **Planning** with the items it waits on.

## Inner dispatch

Read this file before the first inner dispatch:

`.claude/skills/planning/dispatching.md`

Once the groundwork holds:

- the plan has no **Planning** or **Questions**, and the user confirmed its **Compass**;
- every item states its **Context** and, under **Planning**, what is left to design;
- every fact, lead and decision several items share is placed by the issue-drafts rule › Bodies;
- every draft is published.

1. Run inner planners side by side only as `dispatching.md` › Parallel agents allows for agents costing an analyser's run, at most K when the user's request sets `pool <K>`, dispatching the next item as each reports. Dispatch a new `planner` per item §Waves sends to one, in the background and in the main checkout, briefed `inner` with `Issue: <owner>/<repo>#<n>` as the first line and the plan number. A segment whose members share their design is one item; group no other items, refining `dispatching.md` › Brief size: every turn re-reads a planner's whole context, so its cost grows faster than its items.
2. Settle the inner planners' questions and plan findings yourself (planning §Decisions and questions), raising to the user only those past your picture, and resume every inner planner whose item a decision, answer or plan change affects, already deepened or not, each resume counting as a planner in flight.
3. Once every inner planner has reported, review the items they deepened under `issue-tree.md` › Readiness.

<!-- @end -->
