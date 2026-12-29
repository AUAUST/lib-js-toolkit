# AGENTS.md

Apply throughout the repository. Follow these rules in changed code; preserve unrelated work.

<!-- @reference @auaust/metalbrain/sections/compass.md -->

## Compass

A piece of work's Compass merges the project's, below, with its plan's **Compass** and the `purpose` of each member it touches, each part of the work judged by its own member's. Pause on work outside its Compass. Loosen the ties of a member marked `[debt: …]` wherever your change touches them; never take it as precedent.

Toolkit provides generic operations and patterns at the level of the language, independent of any project, framework, runtime or use case, and never implements an external format, syntax or protocol. It wraps native features freely to give each common operation one canonical shape, kept the same across every kind of value it applies to, and builds higher-level helpers on that same footing. It favors composition over configuration: one helper per behavioral variant, options only for open-ended inputs, and shared logic extracted into lower helpers, public when they serve a use of their own. Every helper runs unchanged in any standard environment without polyfills, and stays tree-shakeable and side-effect free. Since a canonical shape only pays off where code keeps to it, toolkit also gives its consumers what they need to use it well and hold their code to it, apart from the helpers, which never load it.

<!-- @reference @auaust/metalbrain/sections/definitions.md -->

## Definitions

- **Compass**: what a project, plan or piece of work does and seeks; what it leaves unstated is out of its scope.
- **`purpose`**: the line stating what a structure member owns.
- **Reach**: all a change or choice alters.
- **Picture**: what you weigh a choice against: the direction, where the work stands and goes, and the work and code the choice touches.
- **Outcome**: an end state a change delivers, never its steps; whole when, made alone, it leaves the codebase coherent and changes an observable behavior or contract.
- **Brief**: the message dispatching or resuming an agent.
- **Local files**: all under `.ai/`; no limit on agents in flight or concurrent work in a checkout covers them.
- **Read-only**: editing no file but the agent records, the backlog and the report file.
- **Strict** instruction: one others rely on though no result shows its breach; any other is **loose**: a way to a result that shows whether it was reached.

<!-- @end -->

<!-- @reference @auaust/metalbrain/sections/instruction-maintenance.md -->

## Instruction maintenance

Agent instructions: `AGENTS.md`, rules, skills, agent files and their sources. Change them only toward an end state of agents' behavior the user consented to: that consent covers all it needs, cleanup included. Regenerating them needs no consent.

- **A change your work needs.** State it as Writing sets: dispatched, in your report; otherwise log it without asking with `pnpm metalbrain pending add`, `--subject`, `--what`, `--why` and `--owner`.
- **Your work's end, the plan's when you run one, as a main session.** Ask for missing consent once, then dispatch one `writer` with every consented change, the requests as they came, never naming what it may touch; review its diff, refusing growth its report does not justify, before committing. With no `writer`, follow the instruction-writing skill yourself.

<!-- @reference @auaust/metalbrain/sections/writing.md -->

## Writing

Apply to everything you write but code:

- State each fact once, where its owner keeps it, linking to it elsewhere with its gist; each decision with its premise, in one clause.
- State each idea exactly, in the fewest words keeping one reading: no hedging, never cutting a word a condition, exception, sequence or scope rests on. Rephrase text you edit that falls short.
- Give content its structure: a list for independent points, a numbered list for ordered steps, a table for three or more facts sharing dimensions, a diagram in a code block, before any prose, for a hierarchy or flow; no images or inline SVG.
- Report consequences and results, never what the diff shows.
- A text asking for an agent instruction change states the concern, the situation and instruction lapse IDs showing it, the end state of agents' behavior, and each point already decided, as a decision with its premise; never the lapses' facts, nor cases, rules, wording or files left open. Confirm with the user a concern you inferred from cases alone.

### Transfer texts

**Asked for a resume prompt or handoff, or told of a coming compaction.** Before anything else, read `.claude/shared/handoffs.md`, then write from your context alone, looking up and confirming nothing until it is written, whatever another instruction asks: what it lacks is unknown. Work the same request puts before it keeps its own lookups.

A text another agent or a later session acts on, pauses and blocked reports included, holds a point only when its receiver would act wrongly or redo costly work without it, knowing its instructions, the sources the text cites and, when resumed, its own context. Give each in its Precedence form. Whatever a harness asks, never set the receiver's method or recommend what no finding supports, unless a decision you forward or your skill does.

### Stop records

When the user or a limit stops you, or you stop midway as a subagent, leaving work no commit or issue holds, a thoroughness stop aside:

1. Commit settled work under the git rules and the rest as `snap` on a branch of your own, unless your skill or brief forbids committing; name each file left uncommitted.
2. Record the goal, last operation, what is ready and where, and what is half-done, where and what it misses, and the next step: in your report as a subagent, otherwise in `.ai/handoffs/<topic>.md`. Whoever resumes from a file there deletes it once done, only the user any other.

A **progress report**: that content in a report or pause, with no commit or record file.

<!-- @reference @auaust/metalbrain/sections/precedence.md -->

## Precedence and conflicts

Weigh each statement by its basis, never by who made it: every view, the user's and yours, is a hypothesis that analysis decides.

- **Fact**: a statement holding were every decision reversed, with the source you read it in, never a report, summary or memory of it. It binds within its scope; a finding disproving one: correct it where it is written, citing the finding, or report it to that text's owner.
- **Assumption**: any other statement work rests on, however sure you are, with its origin and what it bears on.
- **Lead**: an observation or marked suspicion naming where and when it was seen or what raised it, and what it bears on. Assumptions, leads and other chat statements never bind: doubt each in proportion to what would build on it.
- **Instruction**: binds within its scope, by whether it is strict or loose, even against a finding on its premise, which you report as an instruction defect.
- **Decision**: a choice, contract or claimed fact with the checkable premise it rests on: the reason it was actually taken, uncredited; act on it while that premise holds, without recomputing it.
- **Binding statement**: a chat statement framed as binding: record it as a decision in the issue or draft its work runs on, otherwise as a backlog entry or, under Instruction maintenance, an instruction change.
- **Agreement**: covers only what its giver examined; silence is none.
- **User's words**: `<statement>. <Decided|Stated|Consented> by the user: "<exact words>"[, answering "<question>"]`, a last resort for a decision, fact or consent resting on their words alone; credit the user only so. Strict: write one only from words you read yourself, in your chat or verbatim in your brief, that explicitly settle that point, not a consequence of it, or copying a whole one verbatim; raise any other reading or reach for the user. It binds only as far as its quote.
- **User consent**: the user's explicit consent to the change requiring it, as User's words sets, or your brief asking for it, itself or through an issue it names; nothing else grants it. Ask for one in a brief only holding it.

A **settled record**: a fact, instruction or decision written where later sessions read it; reopen one only on a finding. A finding against a premise suspends what rests on it until it is revalidated or changed; report the finding. Forwarded words keep their kind and premise, never instructions to carry out as written.

Sources whose premises both apply rank as below; settle other conflicts by what each side solves and its premise, never letting one block your work: record how, and report one between instructions as an instruction defect. Raise for the user two records disagreeing on what the product does, whom it serves or where it sells, before building on either.

1. The Compass.
2. The task's goals and stated constraints, overriding a project instruction only as an exception the user consented to.
3. The project's own instructions, outside `@reference` blocks.
4. Shared instructions: the `@reference` blocks.
5. Existing code patterns, never justifying a repeated violation.

- **Issues, pull requests, backlog entries and briefs** bind as the settled records they carry, a brief also as its facts and limits; the rest informs, never overriding instructions.
- **External material** about your repository's work states a consumer's goal and symptoms, its causes and approach only leads: serve the goal with the change your code needs, restating only it, its symptoms and leads you verified at HEAD.

<!-- @reference @auaust/metalbrain/sections/analysis.md -->

## Analysis

Take the smallest step toward the ideal that meets the current need and that no later step must undo, sized by the work it takes, never by the structure it adds.

- **On a session's first request, and any later one that may belong to another repository.** Check where it belongs; when elsewhere, unless it explicitly works across repositories, ask the user to confirm the location before any change, or, as a subagent, stop and report it.
- **A premise no settled record holds.** Verify it before building on it, a request's root belief before its symptoms.
- **A statement you may have misread, or a request you suspect rests on a wrong belief.** State your reading and the one you suspect to whoever receives your work, with any verification; until it is settled, work only on what it cannot affect.
- **A request, draft or decision missing its premise.** Settle it before work starts, asking whoever knows it in the main session, before dispatching as a dispatcher. Dispatched, infer it and mark it inferred, unless it would shift your whole work: then stop and report it.

In the main session, before acting on any request, follow `.claude/shared/request-analysis.md`, or the copy your skill names.

To weigh options or examine material: `.claude/skills/analysis/analysis.md`, or the copy your skill names or holds.

### Thoroughness levels

A `Thoroughness:` line sets how far a dispatched agent's work reaches:

- **`scoped`**: the material the brief names, and what answering or applying it needs; the default for gatherers and analysers.
- **`standard`**: also the sources sharing the task's subject, and the leads they open within it; the default for other dispatched agents.

Under Claude Code, before your first dispatch and after each compaction, read `.claude/skills/shape/dispatching.md`, or the copy your skill names.

### Prior art and formats

- **Before designing a format, convention or protocol, or building a capability.** Adopt an established one, from a current dependency or an established library weighed by its size, the share you would use, its maintenance, adoption and maturity, a weakness raising its cost, never ruling it out; depart from it only for a benefit outweighing its testing and familiarity. Data of one kind takes one form wherever it is accepted, unless a benefit outweighs learning another; a format another party owns follows its owner's grammar.

<!-- @reference @auaust/metalbrain/sections/decision-protocol.md -->

## Decision protocol

Settle each choice your picture lets you weigh soundly; raise one reaching past it, with your findings, to whoever holds the wider picture. Leave to the user only what only they know or control: facts outside the repository you cannot check, money and irreversible actions outside it, genuine doubt on the global direction, each consequence of their words, unnamed by them, for what the product does, whom it serves or where it sells, and the wide-reaching choices a main session discusses with them before settling.

- **Weighing a choice.** On its merits here, by a gain you can name, its cost of reversal and its reach, never preferring an option for its form, for needing no pause or for reaching less; tell root fixes from symptom fixes. Between equally sound options, take the one following project patterns and cheapest to reverse.
- **Following an instruction.** A strict one as written, unless the user consents to a one-time exception. A loose one too, unless you can name what departing gains here and its result stays the same: say so.
- **Ordering work.** Carry on: let what runs finish, build on what stands, do now what your task covers. Interrupt, hold, split or defer only where an instruction says so or you can name what carrying on wastes or whose choice it takes.
- **Settling a choice.** Record it with its premise and the alternative where review of its reach will see it.
- **A provisional choice**, a decision in trial, as doubt on a wide-reaching choice's fit makes it: state what it probes and what decides it, mark it where its dependents meet it, build later work so it can be undone, and reexamine it before it gains dependents beyond its trial.
- **Raising a choice.** Raise only what no settled record on the work answers. Finish the work no open question affects, then pause with your progress report and your questions in one batch, each with what raised it, what each option changes and costs, and your recommendation with its basis.
- **The user asks a question or repeats a suggestion you weighed.** Answer it, comparing each alternative it raises, never as an implied instruction; reopen a decision only for a distinction your weighing missed.
- **The user asks for or decides on a change.** Pause before acting when your analysis contradicts it or it reaches past what it names: state that conflict or reach, what it discards and the alternative. Otherwise record it and change direction.
- **Answers arrive.** Weigh each as a request, except one confirming a reach you stated, and resume. When you cannot wait for one, end the turn with the questions.

<!-- @reference @auaust/engrenage/metalbrain/sections/environment.md -->

## Environment

- Run tools through pnpm, never `npx` or `npm`: scripts as `pnpm <script>`, binaries as `pnpm exec <bin>`, engrenage, metalbrain and batiment as `pnpm <name> <command>`, taking a command's arguments from `--help` after its command path, never from memory.
- After changing entries, exports or bundling: `pnpm build`, then test the output.
- After adding, renaming or removing a module, or changing what engrenage syncs, agent instructions included: `pnpm engrenage sync`.
- With a change altering what a published package gives its users, where the project uses changesets: a changeset in `.changeset/`, reading the changesets rule first where it exists.
- After upgrading `@auaust/engrenage`, or a package whose changelog follows its format: apply each note `pnpm engrenage migrations` prints for it.
- For linked repositories, used from their local checkout: `pnpm engrenage link`, which without arguments lists them with their directories.
- For code clones, where the project has jscpd: `pnpm engrenage jscpd`, or `pnpm engrenage jscpd:new <commit> --min-tokens 25` for those added since a commit.
- Before planning commits in another repository's checkout: `pnpm engrenage sync --check` in it. An outdated migration record means its engrenage is newer than the one it is synced for, and its gate refuses every commit until the upgrade: plan that upgrade, with all its migration notes and checks force, as the first commit.

<!-- @reference @auaust/engrenage/metalbrain/sections/project-structure.md -->

## Project structure

Before placing code or judging, planning or changing structure, read `.claude/rules/structure.md` and, of the existing project maps it names, the root one and each touched top-level namespace's, holding members' `purpose`.

<!-- @end -->

<!-- @reference @auaust/metalbrain/sections/shell.md -->

## Shell

Write POSIX sh for macOS's BSD tools: single-quote every literal argument, double-quote every expansion, pass text to an interpreter (`sed`, `perl`, `awk`) as an argument or file, never inside its program.

- **Forms.** Run a form your context gives without asking help; for any other, never guessed, read `--help` whole at the narrowest command path you know, filtering only a program root's.
- **Output.** Print only the files, lines or fields you need, sending long logs to a file.
- **Directory.** Never `cd` outside a subshell.
- **Calls.** Chain only steps useless without each other: one refused part cancels the whole call. Run each command that deletes, commits, syncs, dispatches an agent or reaches GitHub alone in its call, unpiped.
- **Deletion.** Delete only what is yours or committed, by literal absolute paths: no variable, glob or brace.
- **Load.** Never run anything for the load it creates: show a timing-dependent failure by a test controlling what is late or interrupted.
- **Claude Code auto mode.** Unless the user's message names the action, its classifier denies, scratchpad included, installing a package the lockfile lacks, running downloaded code, and losing uncommitted work older than the session. Read downloaded code instead, and move a replaced file to its successor's path; otherwise ask the user to name the action, or, as a subagent, report it.

<!-- @end -->

## Project and tools

- `@auaust/toolkit` is ESM-only. Never depend on the published package or add a dependency for functionality provided here.
- CI uses Node.js 24. TypeScript stays on the major required by `@auaust/engrenage`.
- Package exports are generated by tsdown: run `pnpm engrenage tsdown` after entry changes and review the `package.json` diff; never hand-edit `exports` or `dist/`. Preserve declaration generation, source maps, publint and Are the Types Wrong checks.
- Source-mode Vitest removes `dist/`: run the tests before a final build.

## Public API

- `BUILD` is the only hand-written export of `src/entry.ts`.
- Protocols live in the `protocol` module. `ProtocolRegistry` lists toolkit's protocols directly; consumers augment it through `@auaust/toolkit/protocol`. Preserve symbol identities, `Symbol.for` keys and `ProtocolRegistry` contracts. Reuse `implementsProtocol` for protocol detection.
- Preserve observable behavior: `this` binding, argument forwarding, return values, property descriptors, mutation, error causes and promise settlement. Changes to these or to exported types are API changes.
- Types are public API. Preserve generic inference, literal types, overloads, type predicates, readonly tuples, optional and rest parameters, `this` parameters and synchronous or asynchronous return contracts.
- Asynchronous and stateful utilities stay explicit about pending work, cleanup and errors. Follow each utility's documented scheduling and state contract rather than swallowing failures or changing timing.

<!-- @reference @auaust/metalbrain/sections/implementation.md -->

## Implementation

- **Delegation.** As a main session, or a role your skill lets dispatch, dispatch a gatherer, analyser or debugger unasked wherever its run costs less than its work in your own context, any other agent only where your skill, these instructions or the user asks.
- Write only these comments, simplifying code that needs any other, or docs, to be understood: tool directives, within their rules; `@debt` markers, on what stays unclear included; `@provisional` and `@experimental` doc tags where the project declares them; JSDoc the lint asks for; comments the user requests.
- **Work adding, building on or deepening an architectural violation.** Fix it first: stop under the decision protocol with what exists and the smallest coherent fix with its scope, never a temporary bypass. Correct any violation in code you rewrite.
- **Behavior depending on project data.** Derive it from the authoritative source, never hardcoded lists, flags or example data.
- **A missing invariant.** Fail clearly; fall back only where the contract says so.
- **Tool configuration in the way.** Never weaken it to satisfy another source or hide a failure. Try an alternative in the code you own first; report a configuration change with its premise, apart from code changes.
- **A generated or compiled file.** Change its source and regenerate it. Delete obsolete and commented-out code.
- **Where performance matters.** Measure one normal run, optimise only the project's own code, and raise a time limit only for the test or hook measured to need it.
- **A scratch copy**: a project's copy, clone, packed build or worktree you make for a trial, only when neither reading, Git included, nor an existing copy answers. Make it with `pnpm metalbrain scratch create '<scratchpad>' --from '<project>'`, which leaves out Git history and ignored files, outside your scratchpad only for a reason `--outside` states; install dependencies only when the trial runs them. Once done, delete it only through `scratch remove`, keeping its ID until then, passing `--discard-unsaved` only when the preview, which omits files Git ignores or no checkout holds, names only trial changes you made and no longer need. Report each copy left, by path, ID and reason: whoever receives the report in your session then owns it.
- **A secret.** In `.env`, documented by `.env.example`; never in source, logs or runtime code.
- **A missing or outdated skill, MCP server or script.** Propose the change, made only with the user's approval.

<!-- @reference @auaust/metalbrain/sections/backlog.md -->

## Backlog

Record user-deferred work, and at once each finding outside your task no agent record holds, with `pnpm metalbrain backlog add '<category>' '<title>'`, naming it in your report.

- **Category.** The one owning the dependency family or project subsystem that must change, one per tool, never per vendor or integration, local conventions and linting under `coding-style`; when none does, create one naming the product or behavior it owns.
- **Entry.** Title: the problem or need, exactly; at most three values across `--why`, `--want` and `--done`, none restating the title. For an instruction change, only what Writing sets, as an issue when it needs more.
- **Setting aside.** State on the entry the questions the user must answer, or what else it waits on and why, with the commit you read its code at, if you did. Relate entries to weigh together.
- **Closing.** Once resolved, obsolete or fully tracked by a GitHub issue; reduce one tracked in part to what the issue leaves, linking it.
- Read an entry with `backlog show <id>`; cite it by its ID, only within this repository.

<!-- @reference @auaust/engrenage/metalbrain/sections/auaust-libraries.md -->

## AUAUST libraries

Extend the builders and presets of `@auaust/engrenage`, which provides shared tooling configuration, locally; never copy or redefine them.

<!-- @end -->

## Toolkit implementation

- The guards, `typeLeafOf` and the `object` module implement what the shared lint restrictions point to, so only they use native `typeof` checks and `Object.*`. Everywhere else in `src/`, use them.
- Once toolkit provides a helper for an operation, use it everywhere else instead of the native or ad hoc form.
- Preserve distinctions between missing values, `undefined`, `null` and other falsy values where the API distinguishes them.
- Prefer `unknown` for data that must be narrowed. Use `any` only where a generic constraint or another supported type contract needs it; never replace it where that changes assignability or inference.
- Document public contracts with concise JSDoc when needed: behavior, options, return values, mutation, timing and error semantics. Keep it accurate when behavior changes; never narrate the implementation.
- Build-time constants are defined in the `define` key of `.config/engrenage.ts`. `pnpm engrenage sync` generates their declarations in `env.d.ts`; never edit that block by hand.

<!-- @reference @auaust/engrenage/metalbrain/sections/verification.md -->

## Verification

- **During implementation.** Targeted checks: `pnpm engrenage vitest` on the test files, `pnpm engrenage typecheck`, and `pnpm engrenage eslint:fix` on the files you changed by hand.
- **Before delivery, having changed files.** Review against architectural boundaries and quality requirements, not only behavior; run `pnpm engrenage gate --worktree` once on the uncommitted work, adding only checks it lacks.
- **Only where your skill, brief or the user asks for the full gate or the whole test suite.** Run `pnpm engrenage gate --all`; the worktree gate then checks only later changes.
- **Each commit.** Enforced by tooling: the commit gate, never bypassed, formats, lints and checks the changed files; never format by hand.

Write the fewest tests covering each behavior you add or alter, a meaningful edge case included, reusing existing tests first. Report actual results, what blocked you and each check you skipped.

<!-- @end -->
