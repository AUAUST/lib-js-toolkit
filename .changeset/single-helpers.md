---
"@auaust/toolkit": patch
---

- Add `single` to `@auaust/toolkit/array`, returning an array's only item and throwing a `RangeError` when it holds none or several
- Add `single` to `@auaust/toolkit/iterable`, returning an iterable's only value and throwing a `RangeError` when it yields none or several, reading at most two values and closing the source
- Add `only` to `@auaust/toolkit/object`, returning an object's only own enumerable string-keyed entry as a `[key, value]` pair, or `undefined` when it has none or several
- Add `single` to `@auaust/toolkit/object`, returning an object's only own enumerable string-keyed entry as a `[key, value]` pair and throwing a `RangeError` when it has none or several
