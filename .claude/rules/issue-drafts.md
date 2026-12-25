---
paths:
  - .ai/issues/**
---

<!-- @reference @auaust/engrenage/metalbrain/rules/issue-drafts.md -->

# Issue drafts

## Filing

- Before creating an issue, search the target repository's open and closed issues on its concern, and extend the one you find.
- An input issue whose fix the current repository owns: write the fix into it, its original report condensed into **Context**.
- The open-issue index, under a skill loading one: the output of `pnpm metalbrain planning issue search`, written to a temporary file outside the repository.

| Finding                                                               | Type                                                                                                                                                             |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A defect, its fix settled or not                                      | `problem`, with its `defect`                                                                                                                                     |
| Positive work the request or the user accepted, that you do not apply | `task`, with its `nature`                                                                                                                                        |
| Positive work worth considering, not accepted yet                     | `idea`, with its `nature`                                                                                                                                        |
| An analysis later work draws on                                       | `resource`, `material` `report`                                                                                                                                  |
| An internal behavior or contract the project keeps track of           | `resource`, `material` `specification`                                                                                                                           |
| Outside documentation the project relies on                           | `resource`, `material` `reference`; where the project enables the `reference` environment, written in its platform's `reference` domain instead, filing no issue |

| Field or part | Set                                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `complexity`  | On `task` and `problem`, by the planning sheet's option descriptions: it sets dispatch effort and level                   |
| `priority`    | Only for work due before or after normal work                                                                             |
| Labels        | The target repository's labels whose description fits                                                                     |
| Title         | Its subject, without prefix, in sentence case without trailing punctuation; a `task` or `problem` title states its result |

## Repository

- File each issue in the repository owning the code it changes, a `resource` in the one acting on it; a registered repository (planning-sheet rule › Repositories) needs no confirmation under Analysis. Filed outside your repository: the new issue names where you found the finding, and the issue or draft leading to it links to it.
- Owner not registered, or the current repository without a GitHub remote: a backlog entry naming the owner instead.
- **Drafting for another repository**, an external write: the symptoms you see, their reproduction and the outcome you need (Precedence and conflicts › External material).

## Bodies

Items are `task` and `problem` issues. Write each issue complete, read with its ancestors, for the agent the first matching row sends it to:

| Shape                                     | Agent                                                                     |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| Item with sub-issues and **Housekeeping** | None: the session dispatching its sub-issues applies it once they land    |
| Other item with sub-issues                | Worker, once every sub-issue is closed                                    |
| Item changing only agent instructions     | Writer                                                                    |
| `task`, or `problem` with **Fix**         | Worker                                                                    |
| `problem` without **Fix**                 | Debugger: finds the cause and the fix                                     |
| `plan` or `segment`                       | None: its orchestrator checks its **Done when** once its sub-issues close |

An item states its outcome and boundaries, never the procedure: its end state's owners, patterns and structure are outcome; steps, helpers, reuse and internal shapes are procedure. Uncertainty lives only under **Planning**, **Questions**, **Assumptions** and **Leads**, never in a vague **Done when**, **Fix** or **Housekeeping**: a suspicion taking work to confirm under **Leads**, marked; a question the work needs settled first under **Questions** or **Planning**. Code state the work is about or acts on goes under **Context**; code beside it or supporting it, an implementation direction included, under **Leads**.

Write **Facts**, **Leads**, **Assumptions** and **Decisions** as numbered entries, or a table where Writing calls for one, each in its Precedence and conflicts form; a constraint or no-go elsewhere states its premise too. A decision settling a question takes the premise its findings give it, else the User's words form, never framed as overriding another option. Place each entry and open point in the lowest issue whose tree holds all the work resting on it; an ancestor's hold below it. Cite as a source only what outlives the session, never a report, handoff or scratchpad file: state what it holds.

| Section                    | Holds                                                                                                                                           |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Header line                | Inside a tree only: `<plan sections it builds on>: <gist>`                                                                                      |
| **Compass**                | What the work seeks, why, and what it involves, in sentences; technical features only when a structure is the outcome                           |
| **Facts**, **Leads**       | What the work and its sub-issues' rest on or start from, beyond the ancestors', sites verified to hold a defect included                        |
| **Assumptions**            | What the direction, its reach, home and design, rests on unverified, each with what was read and what it bears on                               |
| **Decisions**              | The choices and constraints binding the work and its sub-issues' that no ancestor settles; file names or layout only when they are the decision |
| Model sections             | A plan's exact contracts, only for surfaces items share while built concurrently and for user-facing APIs; as tables, trees and diagrams        |
| **Context**                | A segment: what it adds. An item: the problem, its cause, its reach by domains and patterns, rabbit holes and no-gos                            |
| **Prerequisites**          | Only issues tree order does not imply, each `<GitHub reference>: <what this issue needs from it>`, also in `blockedBy`                          |
| **Provides**               | Only what a Model section of the nearest plan expects from the task, one line each: `<Model heading>: <what it provides>`                       |
| **Fix**                    | Exactly when the cause is identified and its fix decided: that fix                                                                              |
| **Housekeeping**           | Numbered steps left once the sub-issues land: commands to run, and edits stating their file and exact text, outside code and tests              |
| **Done when** of a plan    | The capabilities its **Compass** needs and the structure it settles, placement included; no other implementation                                |
| **Done when** of a segment | What the rest of the plan needs from it, in general terms; never the next item's or the parent's requirement, nor its members' facts            |
| **Done when** of an item   | The observable end state, serving the plan's **Done when** within its **Compass** and **Decisions**                                             |
| **Tests**                  | Optional: only cases **Done when** does not imply, each with its expected result; a regression case states its reproduction                     |
| **Planning**               | Design not finished yet; in a write-up of several ordered changes (issues rule › Applying), the breakdown left to design                        |
| **Questions**              | What investigation could not settle: the findings and the candidate answers                                                                     |

| Text                | Word cap |
| ------------------- | -------- |
| Plan **Compass**    | 110      |
| Issue **Context**   | 120      |
| Issue **Done when** | 110      |

- Other sections: as complete as the item's agent needs, never restating the project's instructions.
- An item changing agent instructions holds, for that change, only what Writing sets: **Done when** the end state, **Decisions** each point already decided, **Context** the rest; no **Tests** case. Its code and checks take theirs as any item; without any, its title names agent instructions.
- An issue you create or edit taking up a backlog entry's work: update the entry in the same run, under Backlog.

## Owners

Name in an item's **Context** the domain and role owning each capability it adds or moves, never a file, from the project's structure. A capability no `purpose` covers, or needing new structure: unless the plan's **Decisions** place it, record the structure settled with its premise in the plan's **Decisions**, when there is one, and in the **Done when** of the issue building it. Work other items build on, new structure included, is its own item before the first one building on it, listed as their prerequisite.

## Splits

Split an item only along a seam, never by its size or effort: where an open decision or another open item's code holds up only some parts, they go to different repositories or are reviewed or released apart, or other work builds on one of them (§Owners); after a `Thoroughness stop: split`, along the outcomes its report lists.

- **One outcome.** Parts delivering it only together stay one item: never split by layer or activity.
- **Nested split**, into sub-issues: the parent keeps its **Done when**, each sub-issue adding a narrower one. **Parallel split**, into a new sibling: it takes its part from the original, none in both; a part both need is a dependency, ordered as such.
- **Any split.** Each **Tests** case of the original lands in exactly one item, each entry where §Bodies places it; never drop, shorten or defer a part: one whose design is unsettled goes under **Planning**. A split, merge or reorder keeps the plan's **Compass**, **Decisions** and **Done when**: changing one is a plan decision of its own.

## Drafts

Write and edit issues as local drafts in `.ai/issues/`, every rule on issues applying to them until published, never editing a claimed `<ref>.md`: `publish` merges against it. Read `.claude/rules/planning-sheet.md` before your first draft, unless reading a draft loaded it.

- Start by reading `.ai/issues/`, where other sessions draft too: resume only your task's drafts, those the user names and those of the issues you were given; edit, check and publish only those you created, claimed or resumed.
- Read a published issue with `pnpm metalbrain planning issue read`, never from its `<ref>.md`, and claim it before its first edit; a manifest recording `claim: existing` means another maintainer is drafting it: report it and keep working.
- Bring an issue whose body predates its type's sections to them when you edit it, migrating no other; fill or remove every section `create` writes, to the §Bodies shape you mean.
- Order children only through their parent's `subIssues`.
- End each round with the drafts it changed and the changes waiting on each question you asked, each such question written under its draft's **Questions**.
- Publish when your skill says, otherwise once work needs the issue on GitHub: before dispatching it, unless the user asked to dispatch it from its draft, and before a handoff; never after each settled point. Run `pnpm metalbrain planning issue check` on the drafts first, then `publish` on every draft due in one call, and put the diffs it prints in your next message or report. Dispatched and refused publishing: name the checked drafts in your report for your dispatcher to publish.

<!-- @end -->
