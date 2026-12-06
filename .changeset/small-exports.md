---
"@auaust/toolkit": patch
---

- Add `now` to the root entry
- Change `defined` to be the same function as `ensureNotNullish`, its default error message now ending with the received value
- Add `string.raw`, the native `String.raw`
- Add `object.hasValue` and `object.hasOwnValue`, checking that a key, inherited or own, holds a value by SameValueZero
