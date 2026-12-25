---
"@auaust/toolkit": patch
---

- Fix `readonly` and `readonly.isReadonly` throwing on the proxy of a frozen, sealed or non-extensible object
- Fix writes to a readonly object without a prototype throwing a conversion error instead of `ReadonlyError`
- Change `assert`, `ensure`, `expose`, `readonly`, `hasOwn`, `unaccent`, `BUILD` and the `guard` and `string` constants to be dropped by bundlers when unused
- Change the casing helpers to resolve their options once
