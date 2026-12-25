---
paths:
  - "**/*.ts"
  - "**/*.tsx"
---

<!-- @reference @auaust/engrenage/metalbrain/rules/typescript.md -->

# TypeScript

- Infer types from schemas, factories and API definitions, never duplicating them, except an `apis/` interface: write it first and type its factory against it. Preserve strict compiler settings and real optional contracts.
- Interfaces for object shapes, type aliases for unions, functions and mapped types, each named after its concept; never alias a mutable list (`Type[]`).
- No `any`, casts, assertions, `@ts-*` directives or `eslint-disable` comments without a supported invariant; a disabled lint rule is no permission.
- Validate data at external boundaries.

<!-- @end -->
