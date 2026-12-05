<!-- @reference @auaust/engrenage/metalbrain/rules/git.md -->

# Git and GitHub

## Commits

Records here are uncommitted changes to the files of the agent logs (agent-records rule), and files whose only uncommitted changes are debt markers.

| When                                                                    | Do                                                                                                         |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| A task's work is settled: no question on it pending, its checks passing | Commit it before ending the turn, without asking                                                           |
| Only records are uncommitted                                            | Leave them uncommitted, across turns, for your next commit; commit them alone only when you send a handoff |
| A question on the work is pending                                       | Leave it uncommitted, its suggested commit message in your report, unless Writing › Stop records applies   |
| Your work covers several tasks                                          | Commit each task separately                                                                                |

- Stage by path only your changes and the records, whoever wrote them, never naming the records' staging in a commit message or report.
- A task whose work is the records themselves commits like any other.
- Backlog entries the commit gate lists as related: as a subagent, name their IDs in your report unless the commit is a checkpoint; in the main session, close each one the commit resolves and reduce each one it advances to what remains.

| Message part    | Form                                                                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Subject         | `<type>: <summary>`                                                                                                                               |
| Summary         | The label a reader would recall the main change by: lowercase start, no trailing period, no verb the type carries, no parts, reasons or mechanics |
| Several changes | Name what they have in common, never a list joined by "and"                                                                                       |
| Body            | `Closes #<n>` per issue resolved, `Towards #<n>` per issue advanced                                                                               |

| Type      | Main purpose                                                 |
| --------- | ------------------------------------------------------------ |
| `feat`    | New feature                                                  |
| `fix`     | Bug fix                                                      |
| `imp`     | Improvement to something that exists                         |
| `cq`      | Code change that keeps behavior                              |
| `docs`    | Comments and documentation for human readers                 |
| `brain`   | Agentic programming: what steers agents and what they record |
| `css`     | Styling and layout                                           |
| `tests`   | Tests                                                        |
| `update`  | Dependency updates                                           |
| `content` | Content a CMS stores in git                                  |
| `assets`  | Images and other files the code uses, other than content     |
| `files`   | Adding, renaming or moving files and directories             |
| `snap`    | Unfinished work set aside                                    |
| `config`  | Configuration and environment files, other than agents'      |
| `debug`   | Temporary experiment, to be reverted                         |
| `meta`    | Repository matters other than code: license, CI              |

## GitHub

- Write to GitHub only in repositories owned by the AUAUST organization.
- Pass `--repo <owner>/<repo>` to a `gh` command only when it targets another repository than the current one.
- An issue a commit resolves closes when that commit, with its `Closes` line, reaches the default branch on GitHub, never by hand, whatever branch or pull request carries it first. As the session dispatching an issue's work, close it by hand only when no commit resolves it, or, judged for each issue, when leaving it open until then would block other work.
- Reach issues only through `pnpm metalbrain planning issue`: `read <ref> [sections…] [--comments] [--tree]`; `search [query]`; `comment <ref>`; `close <ref>`.
- Other issue writes: a draft (`.claude/rules/issue-drafts.md` › Drafts).

<!-- @end -->
