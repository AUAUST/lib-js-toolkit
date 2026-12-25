<!-- @reference @auaust/engrenage/metalbrain/shared/issue-tree.md -->

# Issue tree

Shaping a tree of planned issues. `§…` names this file's sections.

## The tree

| Issue                | Is                                                                  | Its sub-issues                                                                         |
| -------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `plan`               | A tree's root, holding its Compass, design and decisions            | Its sequence                                                                           |
| `segment`            | A group of items running in any order, without work of its own      | Its members, in any order, never another segment                                       |
| `task` and `problem` | An item, an issue its agent delivers whole: positive work, or a fix | When split, a sequence of its inner parts, at any depth; segments group unrelated ones |

A sequence: the ordered sub-issues of a plan or item, each an item, a segment or a nested plan. An issue with open sub-issues is worked through them first, then its own work, then it closes. Nest new work only under an issue no landed or landing commit closes. A walk runs a tree in order, its walker, a main session, dispatching each ready leaf, an item for its agent.

Proposals are `idea` issues the plan relates to, never sub-issues. Before a plan or item closes, move the facts worth keeping to their owner, a `specification` or an `archive` the plan relates to.

## Decisions and questions

- **Within your picture.** Settle it: write it with its premise into the **Decisions** of the issue it binds, replacing any line it revises, and list it in your reply with the alternative.
- **Past it.** Raise it through your role's channel with your findings, changing no issue it concerns meanwhile.
- **Answered.** Write the decision it settles into the **Decisions** of the issue it binds, and remove the question.

## Splitting a task

A task covers its option or contract, implementation, tests and whatever releasing it requires: closing it leaves the codebase coherent and tested, nothing half-wired. Split a task by the issue-drafts rule › Splits: a part meaningful beyond this task becomes a task of its own earlier in the tree, one meaningful only in its result a sub-issue, and one unverifiable without another candidate task is merged with it.

- Design the final shape before migrating the sites its **Done when** needs moved, so each moves once; move no other (§Reach).
- Split one level at a time, a deeper split's design staying under **Planning** until the walk reaches it.

## Reach

Weigh each direction's reach by the domains and patterns it changes, never reading code down to functions or listing the files it touches; a reach of hundreds of files is a scoping finding to settle before publishing.

- **A domain clearly missing, or no pattern allowing a clean implementation.** Name the fix, weigh its reach the same way, and check the direction then delivers what the plan seeks.
- **A change whose concrete gain now you cannot name.** Leave it out of the plan, choosing a direction that locks no later improvement out.

## Ordering

The walker runs a segment's members at once and a sequence's one at a time. Order an item after another only for a dependency you can name, never for importance; items needing none of each other's output share one segment, though they touch the same files, and a segment independent of the one before it is merged into it. An item nothing can run alongside stands alone in the sequence, never in a segment of its own.

- **An item needs of another only a piece the other does not use itself.** Move the piece into it, both then in one segment, when each stays one feature, verifiable without the other.
- **It needs more.** Order it after all its dependencies, after their segment when they are in one, or merge it with the one it forms one feature with.
- **Housekeeping (issue-drafts rule › Bodies) needs other work first.** That work becomes sub-issues of an issue holding it under **Housekeeping**, applied after them without a dispatch, never an item.
- Never add or split an item only to run work concurrently.

## Deepening an item

Deepen an item until it is ready for its agent (§Readiness):

1. **Read** the item, its ancestors, the nearest plan's **Compass**, the plan sections its header names, its prerequisites and its siblings' gists.
2. **Ground** each contract it fixes or relies on against the code and each owner against the project's structure; write under **Assumptions** what else its direction rests on unverified, the rest being its worker's.
3. **Write** its **Facts**, **Leads**, **Decisions**, **Done when**, the **Tests** cases it needs and its **Provides** (issue-drafts rule › Bodies); **Fix** for a `problem` whose cause is identified and fix decided; **Housekeeping** for an item whose own work after its sub-issues is only that; split it under §Splitting a task. Remove **Planning** once settled, keeping under it only design resting on code another open item writes beyond Model-section contracts and the code, as it stands, of a stopped item whose remainder it joins.
4. **Review** the item and each sub-issue you wrote under §Readiness.

## Readiness

An item is ready for its agent when `pnpm metalbrain planning issue check`, for that agent, passes on the published item and, read with its ancestors:

- its **Done when** meets the issue-drafts rule's item row;
- each contract other items or users rely on is stated, in a Model section or its **Provides**;
- it names each capability's owner and fixes no procedure (issue-drafts rule › Bodies, Owners);
- its **Facts** hold only facts, each with its source, and what its direction rests on unverified is under **Assumptions**, each suspicion marked.

A `problem` without **Fix** needs only the check and the last bullet. An item holding **Housekeeping** needs the check, and each step to be housekeeping (issue-drafts rule › Bodies) whose commands, files and entries exist. Move whatever falls short under **Planning** or **Questions**.

<!-- @end -->
