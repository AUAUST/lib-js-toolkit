---
paths:
  - "**/*.ts"
  - "**/*.tsx"
  - "**/*.js"
  - "**/*.py"
  - "**/*.liquid"
---

<!-- @reference @auaust/engrenage/metalbrain/rules/debt.md -->

# Debt markers

Refines the agent-records rule › Debt. Code is debt, whoever dictated it, when it breaks an instruction on what code must be, however sound its pattern; falls short of what complete knowledge without limits of time, scope or instructions would write; holds only while something outside it stays true; or makes a tool accept code instead of making it right.

```ts
// @debt <what could be better, with a fix only when you know one>
```

- One marker per comment, opening it. Remove one only when your change resolves it.
- Doubt on the fit of sound code's approach makes a provisional choice, and a settled approach whose export contract may change takes `@experimental` where the project declares it: neither doubt alone makes debt.
- A likely or proven bug outside your task is also a backlog entry, its marker kept; code that may or may not be a bug is debt only.

<!-- @end -->
