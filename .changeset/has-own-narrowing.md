---
"@auaust/toolkit": patch
---

- Fix `hasOwn` narrowing a declared or indexed property to `unknown`: the narrowed property now keeps the target's value type, without `undefined` for an optional property
