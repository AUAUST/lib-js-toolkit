<!-- @reference @auaust/engrenage/metalbrain/shared/worktree-dispatch.md -->

# Worktree dispatch

The lifecycle of each file-changing agent your skill dispatches under this file; your skill sets K, the number in flight at once. `§…` names this file's sections.

The working branch: the main checkout's branch your skill commits to. An agent's work: its commits since its dispatch base and its uncommitted rest, its reports aside, reviewed as one diff from that base.

## Dispatch

- Dispatch from the working branch's `HEAD`, its dispatch base, briefed as `Base: <dispatch base>`: at K = 1 in the main checkout, whatever else uses it; past it, each in the background with `isolation: "worktree"`.
- Resume the same agent with an answer, its review's gaps, a gate's failing output or a conflict (§Committing work, step 3), at most twice per cause; instead of a third, dispatch a new agent to continue its work as after a `Thoroughness stop:` (`dispatching.md`), or hold it (§Holding work) while it waits on a decision.
- Complete an agent's work on its final report. Between agent events, end your turn or wait with the longest timeout; never poll.

## Committing work

1. **Bring it in.** From a worktree, cherry-pick its commits unchanged and apply its uncommitted rest, both without its changes to the agent logs' files, which conflict: re-add its new entries by §Dropping work, steps 1 and 3, and cite them by the IDs the main checkout gives them. Stash the main checkout's uncommitted records by path around this step, never other files.
2. **Commit** the rest as your skill sets.
3. **On a conflict or a refused commit**, undo the work in the main checkout as §Dropping work, step 2, keeps the worktree, then resume the agent to rebase onto the working branch's `HEAD`, its new dispatch base, or with the gate's output.
4. **Once committed**, move its unconsumed reports into the main checkout's `.ai/reports/`, then remove its worktree.

## Holding work

1. In the agent's checkout, create and switch to the hold branch your skill names, suffixed `-2`, `-3`, … when taken, and commit there the files it changed but its reports, by path, as `snap`.
2. Drop its work (§Dropping work).
3. Report the held work's branch and state to the user at once.

## Dropping work

Hold work continuing another agent's first (§Holding work), keeping that agent's part.

1. Run `pnpm metalbrain <log> list` for each agent log and the backlog in the agent's checkout, on its hold branch when held, and keep the output.
2. Return the main checkout to the working branch as it stood before the agent:
   - **Main checkout.** Held, switch back; otherwise discard the agent's uncommitted files but its reports, and `git revert --no-edit <dispatch base>..HEAD` its commits: auto mode denies a reset past commits no other branch holds. Held, `git reset --keep <dispatch base>` instead.
   - **Worktree.** Discard the applied rest by path, `git reset --keep` before its cherry-picks, move its unconsumed reports into `.ai/reports/`, then remove the worktree with `--force`.
3. In the main checkout, `pnpm metalbrain <log> add` each kept entry whose ID its own `list` lacks, from the kept line's fields, and file the backlog entries the agent's report leaves you.

## Stopping

Stopping with agents' work uncommitted (Writing › Stop records): stop each agent in flight and hold its work, §Holding work, steps 1–2; the stop record names each hold branch and whether its agent had completed.

<!-- @end -->
