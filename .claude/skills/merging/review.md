<!-- @reference @auaust/engrenage/metalbrain/shared/review.md -->

# Review

Review a diff, from its agent's dispatch base to its tree, or a merger's files as they stand, against the specification of each issue or draft it delivers, otherwise its brief. A finding when:

- **Done when.** A **Done when** clause, or the outcome the brief states, does not hold.
- **Contracts.** The code departs from a **Decision** the issue or its plan states, or from a contract the issue's **Provides** or a plan's Model section above it states.
- **Tests.** A **Tests** case is missing or expects another result.
- **Siblings.** The diff duplicates a helper, test or fixture of work landed beside it, or handles a shared concern apart.
- **Reuse.** The diff adds what the code it touches or a current dependency provides.
- **Correctness.** The changed code holds a bug.
- **Release.** Release work the project's instructions require is missing.

Judge what the specification leaves to its agent only by these, the design criteria and the project's rules. List every finding before sorting: a plan finding when only a change to an issue or the plan resolves it, otherwise a work finding; route both by your skill.

<!-- @end -->
