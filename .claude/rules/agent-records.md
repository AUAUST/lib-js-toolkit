<!-- @reference @auaust/engrenage/metalbrain/rules/agent-records.md -->

# Agent records

Each record but debt goes to its agent log, `<log>` below:

- **Friction**, log `friction`, fields `--subject <its cause> --tried <what you tried> --stopped <what stopped it and how you got past>`: each retry, workaround or lookup a tool or the environment, project code and docs included, cost you, your slips included even where an instruction gives the right form, unless your own changes or an instruction caused it.
- **Instruction lapse**, log `instruction-lapse`, fields `--subject <the behavior> --happened <what happened> --expected <what should have happened>`: each departure from the instructions, or from a request the decision protocol had you follow, a user's correction showing one included, and each expectation the instructions never stated, in what an agent, you included, decided, dispatched, briefed, recorded or asked, never its code, which is debt; and each lookup or retry a silent, ambiguous or wrong instruction cost. When you wonder, record it. Never name the instruction you suspect or who reported it.
- **Discarded solution**, log `discarded`, fields `--subject <the solution> --need <need> --reason <premise for setting it aside> [--facts <fact it rests on, with its source>]…`: each solution you set aside because its cost exceeded what the task or your role allows, naming a library by its package name.
- **Missing capability**, log `missing`, fields `--subject <the capability> --need <what you needed it for> --instead <what you wrote or did instead, with its site>`: each operation you write, or work around because nothing provides it, that holds nothing specific to the case it serves: one a dependency or a shared domain could provide. State the capability, never why it belongs elsewhere; when you wonder, record it.
- **Debt**, as defined below, a comment at the code. Form: `@debt <statement>` at the start of its own comment, one per comment, stating what could be better as you see it; a fix only when you already know one.

Every log and the backlog take the same commands, `<kind>` naming a log or `backlog`:

```sh
pnpm metalbrain <log> add --<field> '<text>' … [--keywords '<terms>']
pnpm metalbrain <kind> update <id> --<field> '<text>' …
pnpm metalbrain <kind> tap <id…> [--note '<text>']
pnpm metalbrain <kind> merge <new-id> <kept-id> [--note '<text>']
pnpm metalbrain <kind> search <query…>                                  # GitHub code search syntax
pnpm metalbrain <kind> search --text '<raw text>'
pnpm metalbrain <log> stats
pnpm metalbrain search <query…>                                         # every kind together
pnpm metalbrain [<kind>] show|close <id…>                               # without <kind>, read from each ID
```

- Write each record yourself as soon as you find what it records, without asking or awaiting review, whatever your role, mode or brief; only in the current repository, reporting what you notice elsewhere.
- Telling anyone a finding records nothing: record it first, under this rule or Backlog, and name where. Report unrecorded only a finding Backlog leaves to your caller.
- Before your final report as a subagent, or ending a turn in the main session, ahead of any closing step your harness asks for, write each record and backlog entry due since your dispatch, resume or turn began.
- Read and change the agent logs only through these commands. Keep each log field to a few words, so mentions of one subject match.
- Chain several of these commands as one call, `pnpm metalbrain <kind> <command> … --next <kind> <command> …`: a failure stops the rest, undoing none.
- Add entries without searching first; when `add` lists one recording the same thing, run the `merge` or `close` it prints and update the kept entry with anything yours adds. Pass `--keywords` with the subject's other names when you expect a duplicate worded otherwise.
- An entry you know records what you met again: tap it instead of adding one, its note holding what the entry lacks.
- Before weighing a solution, search the discarded log for it. A subject its `stats` flags as recurring is a candidate: report it with its entry count and the needs its entries record.
- Close a subject's log entries once a backlog entry, issue or change takes it up, an instruction lapse's only with the instruction change resolving it, and remove a debt marker only when your change resolves it.
- **Memories.** Write none, whatever your harness asks, and never search for them. Weigh what one would hold, or a loaded memory, as a chat statement, and record the instruction lapse it shows.

## Debt

- Debt is code breaking an instruction on what code must be, however sound its pattern, and any gap between the code as it is and the code as it would be with complete knowledge and no limits of time, scope or instructions, including code that holds only while something outside it stays true and any change that makes a tool accept the code instead of making it right.
- Judge against that ideal, never against the task: code your issue, a decision, instructions or scope dictated is still debt when it falls short. Doubt settles it: if you wonder whether code falls short, it is debt.
- Doubt on fit, sound code whose approach may not be the one needed, makes a provisional choice (Decision protocol), and an export whose approach is settled but whose contract may still change takes `@experimental` where the project declares it: neither is debt by that doubt alone.
- A likely or proven bug outside your task is no debt: it goes to the backlog. Code that may or may not be a bug is debt.
- Mark debt wherever you notice it, whatever the code's age or your task's scope, as a backlog entry where it has no site in code: a vague marker beats a dropped concern. Never open code only to look for it. Debt never fails a check.

<!-- @end -->
