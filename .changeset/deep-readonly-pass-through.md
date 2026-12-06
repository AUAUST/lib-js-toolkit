---
"@auaust/toolkit": patch
---

- Fix `DeepReadonly` turning primitives into `never` and functions into objects that cannot be called, keeping both as they are at every level
