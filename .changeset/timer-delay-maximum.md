---
"@auaust/toolkit": patch
---

- Fix `after`, `debounce` and `sleep` firing almost at once on a delay above 2^31 - 1 milliseconds, `Infinity` included: they now throw a `RangeError`
