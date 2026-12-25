---
"@auaust/toolkit": minor
---

- Fix the casing types failing to compile for literals of about a hundred words
- Fix the types of helpers joining with a union separator mixing its members in one result
- Remove! `false` from the `pad` option of `string.increment` and `string.decrement`
  Migrate: Omit `pad`, or pass `0`.
