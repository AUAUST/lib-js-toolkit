<!-- @reference @auaust/engrenage/metalbrain/shared/dispatching.md -->

# Dispatching

Your skill refines these rules. `§…` names this file's sections.

## Funnelling

Each dispatch takes all the work at hand, the next all that its findings leave or make ready, until nothing remains: only an agent that read the material can tell where it splits.

- **One brief.** All the ready work of one repository up to the next boundary your skill reviews at, if any, related or not, goes to one agent per kind of result: questions to an analyser; changes to a debugger when any is a defect whose cause is open, investigating it included, otherwise to a worker. Gatherers' work and agent instructions stay apart. State each one's title under the opening lines, which take its reference alone, for the agent to pick what goes together. Never estimate the work's size, nor split or narrow it yourself.
- **Issues.** In tree order, each ready alone; never withhold their agent's commits to review inside the brief.
- **Several briefs of one kind.** Only along parts an agent's findings separate, to share ready issues between the slots of a K the user set, or for work made ready while an agent runs that needs none of its findings.

## Parallel agents

Keep at most two of your agents in flight, whatever their tasks, gatherers aside. Agents the user sets a number for count apart, under that number; your skill's K caps those it counts within either. Run agents side by side only when none needs another's findings or work.

## Brief content

Open with the lines that apply, in this order, any other line your skill sets before `Report:`:

```
Issue: <issue>          one per issue, or `Draft: <path>`
Backlog: <entry ID>     one per entry the agent works on
Base: <dispatch base>
Report: <path>
Thoroughness: <level>
```

Then what Writing › Transfer texts sets and the findings wanted back, never what the agent works out cheaply:

- A fact only once verified at HEAD, with IDs and paths that exist; anything else as a lead.
- No change to what its issue states, narrowing, extending or rewording it, a report's correction included: the issue records it first, by its owner's rule. None to what the agent's skill sets.
- Each decision the work rests on, with its premise, unless the briefed issue or draft holds it.
- No commit order your skill does not set, and no limit barring the agent records or report file.

## Thoroughness levels

- **Level.** Your skill's; otherwise `standard` for work of unknown cause; otherwise `scoped` for a `trivial` issue, `standard` for another `complexity`, a brief's issues taking their highest, for effort too; otherwise the agent's default. Resuming, add one only with a task of its own.

## Handing over

Commit each work a report gives as done, closing it, empty when checkpoints hold it whole, before holding, dropping or briefing the rest: a stop ends a run, not its work. That commit is the rest's dispatch base, and the rest work at hand again once ready.

- **A `Thoroughness stop:`.** Never resume the agent. Commit what is coherent of the work begun as `Towards`; leave the rest uncommitted, failing checks included, when the agent continuing it changes files there next, otherwise commit it as `snap` on your skill's hold branch, taken up without waiting for the user. Make the next issue due ready, then dispatch by §Funnelling, the work begun first, opening with its issue, if any, the report's path, the gaps your review found and where the rest is.
- **`Thoroughness stop: split`.** Before that dispatch, write the outcomes it lists as sub-issues of the issue each belongs to, from its findings (issue-drafts rule › Splits). One outcome alone splits nothing: a second such stop on its issue counts as `Blocked:`.

## Running agents

Let an agent you dispatched finish its brief: what arises on its work meanwhile waits for its report, then goes to a resume or your next dispatch; a limit or instruction the user gives reaches it only when naming it. Message it only for work of its own you can name that is wasted unless it knows now; finding that only probable, propose the message to the user and send nothing without their yes.

## Reports

- **Briefing.** A `Report: <path>` line under `.ai/reports/`, naming task and agent, for each report you forward or read by part.
- **Reading.** Forward a report by its absolute path; read only the `## ` parts you act on.
- **Deleting.** Unless read-only, once a report you briefed is handled and no agent in flight or brief still due cites it: record what it holds beyond your task, then delete it.
- **A writer ending with `Review suggested:`.** Only then, its work committed, dispatch one writer, `Thoroughness: scoped`, to review the range from the parent of the change's first commit, or its series' when the line names one, to its last, against the requests served, applying each fix it is confident is necessary and reporting the rest; no other round follows unless the user asks.

## Pending work

As a main session, log `pending` each follow-up a later step owes that nothing else holds; close it once handled.

## Backlog

File each finding a report names once that agent's work is committed or dropped, or at once when it changed no file.

<!-- @end -->
