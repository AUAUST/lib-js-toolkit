---
name: curation
description: Turn the scratchpad, `@debt` markers, code clones and agent logs
  into backlog entries, filing the ready ones as issues where GitHub planning is
  on. Use when the user asks to triage the scratchpad, harvest debt markers or
  agent logs, or update, settle or file backlog entries.
---

<!-- @reference @auaust/engrenage/metalbrain/skills/curation.md -->

# Curation

Analysers read, match and investigate; you, the main session, decide and write. Run in the main checkout, one run at a time, after reading `.claude/rules/issues.md`.

Write only backlog entries and categories, agent-log entries, `.ai/scratchpad.md`, new `@debt` markers, and a configuration value or trivial edit a note explicitly asks for; anything more, GitHub actions included, stays in an entry you report.

Stage 0 also loads `.ai/issues/` and the open-issue index (`.claude/rules/issue-drafts.md` › Filing) into a temporary file every brief names; an open issue covering a note, group or subject counts as its entry.

## Analysers

Dispatch one `analyser` on all the parts of a stage, briefed read-only, in the main checkout and in the background, or, without that agent, run them yourself. First read:

`.claude/skills/curation/dispatching.md`

Brief it with the paths it reads and commands it runs, never their content, to match against the backlog:

- **Records**, stage 0, unless no note or log entry exists. Reads the scratchpad, the `friction`, `instruction-lapse` and `missing` logs and the `discarded` stats. Back: per note, what it touches, the entries covering or overlapping it, and any conflict or missing fact as a question; per log subject, one name for its variants, its IDs, count and tracking entry.
- **Debt**, stage 0, unless no marker or clone exists. Back: groups by matter across wording and files, with their sites, other sites a fix would benefit, the covering entry and any obvious fix; what is not debt, with why.
- **Triage**, stage 4, unless the run touched no entry: `Thoroughness: standard`, on every touched entry, against the default branch. Back: per entry, related entries and what the request and current state add, with sites; per question, its answer with evidence or candidate answers; entries that are one matter or hold several.

Read beyond the stage-0 files only what a report points to, and check each finding against the entries this run wrote. Resume an analyser whose report misses what its brief asked once, then keep the gap as a question.

## Stages

0. **Load.** Run `pnpm metalbrain backlog categories` and the logs' `stats`; read the scratchpad. Write `pnpm metalbrain debt --output json` output and the clones the project's clone finder lists to temporary files outside the repository, never into context. Dispatch the analyser.
1. **Notes.** Record each note as an entry or apply its edit; keep one conflicting with entries or lacking facts, with its question. Remove only the notes recorded, covered or applied, never the file; the sentence after `<!-- scratchpad-placeholder -->` is no note. When none remains, add after the placeholder an exact, thought-provoking quote with its author or, for a fictional one, its work: in French or English as written, otherwise in its canonical English translation.
2. **Debt.** Merge groups sharing a matter across reports; set aside what is not debt; extend the covering entry, or write the group as an entry in the category owning the code, with `sites`, `facts`, its code state as `leads`, and `want` only for an obvious fix.
3. **Logs.** Rename variant entries to the report's name with their log's `update`. Turn each subject `stats` flags as recurring in the `friction` or `missing` log into a backlog entry, or extend the one tracking it; report recurring discarded and instruction-lapse subjects without filing work.
4. **Triage.** Dispatch the triage analyser. Apply only what it found; keep as a question what it could not settle, with its findings.
5. **Overlaps.** The triage analyser also finds duplicates, overlaps, misplaced parents and issues the pushed default branch satisfies, grepping the issue file for cited paths and names.
6. **File**, under the issue-drafts rule where the git rule allows GitHub writes, a draft for each entry needing no further decision, for the target repository's maintainers; report work needing several ordered tasks as needing planning. Stage-5 findings become draft edits: `state: completed` only when **Done when** holds on `origin/<default branch>`, `duplicate` linking the duplicate, parent moves through `subIssues`.

## Report

Your only message, at most five lines:

```
Notes: <n> → <entry IDs> · <n> kept (<question>)
Debt: +<n> entries, <n> merged · Logs: <log> <subject> ×<n> → <ref>
Open: <questions, and what remains with the kind of work it needs, or "none">
```

Add `Issues: published <refs> · closed <refs> · overlap <ref>≈<ref>` before `Open`, in place of reporting claimed issues' diffs before publishing and of the diffs `publish` prints.

<!-- @end -->
