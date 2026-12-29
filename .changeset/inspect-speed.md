---
"@auaust/toolkit": patch
---

- Change `inspect`, and through it `toMessage`, `toError` and the failure messages of the `assert` and `ensure` helpers, to render plain objects, class instances and errors faster
- Change `inspect` to render as plain fields a map, set, typed array, weak collection or boxed symbol or bigint whose prototype was replaced by one without a `Symbol.toStringTag`
