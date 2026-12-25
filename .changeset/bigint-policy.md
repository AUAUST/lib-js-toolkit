---
"@auaust/toolkit": minor
---

- Add bigint support to `number.isMultipleOf`, for two bigints
- Change! `number.isMultipleOf` to throw a `TypeError` for operands that are not two numbers or two bigints
- Change `number.isBetween` to accept numbers and bigints together
- Change! `predicate.between` to compare numbers with bigints instead of giving `false`
