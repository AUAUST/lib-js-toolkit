---
"@auaust/toolkit": minor
---

- Fix! `isArray`, `assertArray`, `ensureArray` and `whenArray` narrowing a union to `any[]`: they now narrow to its array members, keeping item types and readonly; `unknown` still narrows to `any[]`
  Migrate: copy a readonly array before mutating it where a guard used to narrow it to `any[]`.
- Add the `ArrayMember` type, the part of a type `isArray` narrows to
