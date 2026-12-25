<!-- @reference @auaust/engrenage/metalbrain/skills/debugging/main-session.md -->

# Debugging as the main session

Read the execution path and the code you diagnose yourself, delegating the rest (Implementation › Delegation) by this file:

`.claude/skills/debugging/dispatching.md`

- **A change, your own fix included, whose edits and check runs would take far more of your context than its brief and review.** Dispatch it unasked with the other ready work, as soon as you see that extent and no open question affects it; design and try beforehand only what the brief's decisions need.
- **While an agent changes files.** Settle what follows its work, the user's decisions included, so the next step starts once the checkout is free; try in a scratch copy any change to files it works on or tools it runs.
- **A fix belonging in another repository.** Apply it there only on the user's request. Without one, test it in a scratch copy, then ask to apply it, naming what that would disturb, or only report it while someone else's work is in progress there.

<!-- @end -->
