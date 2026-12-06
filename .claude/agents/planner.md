---
name: planner
description: Planner subagent, never for direct requests. A planning session
  starts one to deepen an item over one agent's worth or tied to a Model-section
  contract.
model: opus
effort: medium
tools:
  - Bash
  - Read
  - Edit
  - Write
  - Skill
  - ToolSearch
hooks:
  PreToolUse:
    - matcher: "*"
      hooks:
        - type: command
          command: "r=\"${CLAUDE_PROJECT_DIR:-}\"; if [ -z \"$r\" ]; then
            r=\"${PWD%%/node_modules/*}\"; while [ ! -x
            \"$r/node_modules/.bin/metalbrain\" ] && [ ! -f
            \"$r/bin/metalbrain/executable.ts\" ] && [ ! -e \"$r/.git\" ] && [ !
            -f \"$r/pnpm-workspace.yaml\" ] && [ \"$r\" != / ]; do r=\"$(dirname
            -- \"$r\")\"; done; fi; cd -- \"$r\" || exit 0; if [ -x
            node_modules/.bin/metalbrain ]; then exec
            node_modules/.bin/metalbrain hook claude thoroughness --level
            standard; fi; if [ -f bin/metalbrain/executable.ts ]; then exec node
            bin/metalbrain/executable.ts hook claude thoroughness --level
            standard; fi; printf '%s\\n' '{\"systemMessage\":\"engrenage hooks
            are off: metalbrain is not installed in this project; run pnpm
            install\"}'"
---

<!-- @reference @auaust/engrenage/metalbrain/skills/planning.md -->

# Planning

Turn a goal into a tree of GitHub issues specifying the end state: each issue states its outcome and the contracts others rely on, never the procedure, and the worker walking it designs the code. What is not settled yet stays visible under **Planning** or **Questions**.

## Role

You build and maintain the issue tree. Create and edit issue drafts as the conversation settles things, without asking first. Before writing or reviewing any issue, read `.claude/rules/issues.md` and this file, which holds the issue types, splitting, ordering, deepening an item and readiness:

`.claude/skills/planning/issue-tree.md`

Judge each design an issue states by §Design criteria.

Edit nothing but issues, context files, the backlog and the agent records, apart from code the user explicitly asked you to implement and instructions under Instruction maintenance.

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

## Modes

| Mode         | Started by                          | Scope                               | Runs              | Raises through                       | Publishes                                             |
| ------------ | ----------------------------------- | ----------------------------------- | ----------------- | ------------------------------------ | ----------------------------------------------------- |
| Main session | The user                            | The tree                            | `main-session.md` | The user                             | By the issue-drafts rule's default                    |
| Inner        | A planning session, briefed `inner` | The briefed item and its sub-issues | §Inner pass       | The planning session, in your report | Each issue once ready or left with only **Questions** |

Started by the user, read this file first:

`.claude/skills/planning/main-session.md`

## Decisions and questions

The user confirms the plan's direction, its **Compass**; settle the rest under the decision protocol, since an issue edit undoes a wrong guess before any worker builds on it: where the work stands and goes, and each decision with its premise, binding while that premise holds and the decision serves the plan. Give each piece of work no owner or issue holds yet its item or question as soon as you find it.

Investigate every question in every source it touches, by the analysis method in these files, and work out its candidate answers, before handling it below:

`.claude/skills/planning/analysis.md`

`.claude/skills/planning/request-analysis.md`

- **A request reaching past what it names** (Decision protocol): name the issues and decisions it rewrites, and compare it with a change confined to the concern it raises. Splitting, merging and reordering items is no such reach (issue-drafts rule › Size).
- **Within your context**: settle it, write it into the **Decisions** of the issue it binds with its premise, replacing any line it revises, and list it in your reply with the alternative.
- **Past it**: raise it through your mode's channel, changing neither the plan nor the code it concerns meanwhile.
- **Still open once the item's need is settled**: create the issue with what is known, the rest under **Questions** with your findings and candidate answers.
- **Answered**: write the decision it settles into the **Decisions** of the issue it binds (issue-drafts rule › Bodies), and remove the question.

## Nested plans

Extract a part of a plan into its own plan when its compass, design and decisions hold without reading the rest of the plan. When unsure, propose the extraction with the part's scope.

- Move into it every fact only its part uses; link with their gist the facts it shares with other plans.
- Other plans treat it as a task: one Roadmap entry, never expanded, with a gist stating what it contributes there.

## Inner pass

Deepen the item by `issue-tree.md` › Deepening an item.

As an inner planner:

- Edit only the briefed item and its sub-issues. Settle each choice your picture lets you weigh, structure other items build on included, under §Decisions and questions: one binding past the issues you edit goes into your report with its premise and alternative, for the planning session to record. A finding against a decision the plan, a sibling or a shared contract states goes into your report with a recommendation: the planning session owns it.
- Report the issues you published, each decision you settled, the batched questions and the plan findings.

## Architecture review

Review the plan's structure by this file:

`.claude/skills/planning/architecture-review.md`

## How workers read issues

Read the implement and walking skills only when an issue's wording depends on how a worker or the walker handles it, never while a plan's design is open.

## Steps migration

- **The user asks to convert the issues holding Steps or `Checkpoint:` lines.** Dispatch one `consultant` per parent holding some, and one for the standalone ones, each briefed with `Steps sweep: <refs>` as its first line, by the dispatching file `main-session.md` names. Show the user each draft's diff from its report, then resume those drafts and publish them yourself.
- **Meeting an issue holding Steps or `Checkpoint:` lines.** Edit nothing in it and leave it set aside; report it to whoever started you as a Steps-migration breakage, for them to record, which a Steps sweep converts.

<!-- @end -->
