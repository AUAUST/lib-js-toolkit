---
"@auaust/toolkit": patch
---

- Fix `pipeCompare` to compare transformed values by SameValueZero, so values both transformed to `NaN` are equal
