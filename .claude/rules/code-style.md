---
paths:
  - "**/*.ts"
---

<!-- @reference @auaust/engrenage/metalbrain/rules/code-style.md -->

# Code style

## Enforced by tooling

- Prettier and ESLint enforce formatting, layout and lint rules through the commit gate.

## Not checked by tools

- Static imports; `import()` only for code gaining from loading later.
- camelCase for functions and variables, PascalCase for classes, components and types, keeping the `create…`, `use…`, `define…`, `get…`, `is…`, `has…` prefixes and platform-defined names.
- One blank line between sibling statements, none inside literals or argument lists; only two or three one-line declarations of one kind, without callbacks, conditionals or multi-interpolation templates, stay together.
- Each substantial step in its own statement.
- Module-level named functions as `function` declarations; `const` arrows only for logic-free wrappers.
- API factories define methods as named local functions exposed through shorthand properties.

<!-- @end -->

## Toolkit additions

- Use TypeScript for authored library, test and tooling code.
- Keep getters and setters where property access belongs to the contract.
