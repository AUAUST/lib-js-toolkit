---
"@auaust/toolkit": minor
---

- Change! the `when` helpers built on a guard to return `null` for a `null` true branch, instead of the candidate
  Migrate: pass `undefined` to keep the candidate.
- Change! `propertyEquals` to match `NaN` with `NaN`
- Change the members of functions made by `debounce`, `throttle` and `overload` to be non-enumerable, as those of `cache`
- Change `pipeComparator` to resolve a callable transform once, at creation
- Change `diamondBy` and `toMemberReader` to accept a callable object
