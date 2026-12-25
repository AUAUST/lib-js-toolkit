<!-- @reference @auaust/engrenage/metalbrain/skills/instruction-writing/model-facts.md -->

# Model facts

Checked 2026-12-22.

| Models             | Fact                                                                                                                    | Source           |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------- | ---------------- |
| Current Claude     | Follows instructions precisely: ask explicitly for any behavior beyond the literal task                                 | [Claude][claude] |
| Current Claude     | Generalizes a rule from its stated premise to cases it does not name                                                    | [Claude][claude] |
| Current Claude     | Overtriggers on emphasis and thoroughness prompts written for earlier models: state rules plainly, without intensifiers | [Claude][claude] |
| Current Claude     | Copies examples' patterns                                                                                               | [Claude][claude] |
| Claude Opus 5, 5.5 | Delegates to subagents readily: state when delegation is and is not warranted                                           | [Claude][claude] |
| Claude Opus 5.5    | Thinking depth follows the agent's effort setting more reliably than prompt instructions to think more or less          | [Opus 5.5][opus] |
| Claude Opus 5.5    | Follows instructions that name the specific behaviors to avoid, and the stops wanted and unwanted, over general ones    | [Opus 5.5][opus] |
| Claude Opus 5.6    | Reads more than the task needs when it can search: bound its research                                                   | [Opus 5.6][next] |

[claude]: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
[opus]: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5
[next]: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6

<!-- @end -->
