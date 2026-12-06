---
"@auaust/toolkit": patch
---

- Add `only` to `@auaust/toolkit/array`, returning an array's single item, or `undefined` when it holds none or several
- Add `only` to `@auaust/toolkit/iterable`, returning an iterable's single value, or `undefined` when it yields none or several, reading at most two values and closing the source
