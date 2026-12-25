<!-- @reference @auaust/engrenage/metalbrain/rules/git.md -->

# Git and GitHub

## Commits

Records: uncommitted changes to the agent log files (agent-records rule), and files whose only uncommitted changes are debt markers.

- **A task's work settled**, no question on it pending, its checks passing: commit it before ending the turn, unasked, each task in its own commit.
- **Only records uncommitted**: leave them, across turns, for your next commit; commit them alone only when you send a handoff.
- **A question on the work pending**: leave it uncommitted, its suggested commit message in your report, unless Writing › Stop records applies.
- Stage by path only your changes and the records, whoever wrote them, never naming the records in a commit message or report; a task whose work is the records commits like any other.
- Backlog entries the commit gate lists as related: as a subagent, name their IDs in your report unless the commit is a checkpoint; in the main session, close each one the commit resolves and reduce each one it advances to what remains.

A message is `<type>: <summary>`, then `Closes #<n>` per issue resolved and `Towards #<n>` per issue advanced; the commit gate checks this form. The summary is the label a reader would recall the main change by: lowercase start, no trailing period, no verb the type carries, no parts, reasons or mechanics; for several changes, what they share, never a list joined by "and".

Types, by main purpose: `feat` new feature; `fix` bug fix; `imp` improvement to something existing; `cq` code change keeping behavior; `docs` comments and documentation for human readers; `brain` what steers agents and what they record; `css` styling and layout; `tests`; `update` dependency updates; `content` content a CMS stores in git; `assets` files the code uses, content aside; `files` adding, renaming or moving files; `snap` unfinished work set aside; `config` configuration and environment files, agents' aside; `debug` a temporary experiment, to revert; `meta` repository matters other than code.

## GitHub

- Write to GitHub only in repositories the AUAUST organization owns, reaching issues only through the `pnpm metalbrain planning issue` commands.
- Pass `--repo <owner>/<repo>` to `gh` only for another repository than the current one.
- An issue a commit resolves closes when that commit, with its `Closes` line, reaches the default branch on GitHub, never by hand. As the session dispatching an issue's work, close it by hand only when no commit resolves it, or, judged per issue, when leaving it open until then would block other work.
- Other issue writes: a draft (`.claude/rules/issue-drafts.md` › Drafts).

<!-- @end -->
