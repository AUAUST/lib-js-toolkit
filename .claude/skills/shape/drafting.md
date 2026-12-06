<!-- @reference @auaust/engrenage/metalbrain/skills/shape/drafting.md -->

# Drafting

Read `.claude/rules/issues.md` before your first draft.

1. Create the issue draft as soon as a request's scope is clear, unless the task is quick: its brief and commit record all it settles. Update the draft each time the discussion settles a point.
2. Publish the draft as the issue-drafts rule › Drafts times it, unless the user asked to dispatch it straight from the draft, never publishing it. Once none is left, check it against the issue-drafts rule › Size: when it holds more than one agent's worth, follow the shape skill's §Growing scope instead of splitting it yourself; otherwise dispatch it.
3. Dispatch only issues of one agent's worth: an issue with sub-issues through them one at a time in order, then, unless it holds **Housekeeping** (below), the issue itself, whose worker completes its **Done when** on what they landed. Brief the worker with `Issue: <owner>/<repo>#<n>` for a published issue, `Draft: <absolute path>` for a draft.
4. Commit a published issue's work with `Closes #<n>`. Delete a draft never published once its work's review and commit are done; the worker never deletes it.

An issue holding **Housekeeping** is dispatched through its open sub-issues only, never itself. Once their work is committed, apply it yourself, a change the last row of the shape skill's §Agents lets you make, by this file:

`.claude/skills/shape/housekeeping.md`

- Its commit: under the git rules through the commit gate, closing the issue as step 4 states; the gate refusing one stops you as a failing step does.
- Handing it back: tell the user the step and output that stopped you, and handle the fix it calls for as any finding.

<!-- @end -->
