---
"@auaust/toolkit": minor
---

- Change `sortBy`, `toSortedBy` and `diamondBy` to throw a `TypeError` for a key that is neither a function nor a property key
- Change! `partition`, `difference`, `intersection`, `filterMap`, `groupBy`, `keyBy`, `pullBy`, `deduplicate`, `deduplicateBy`, `toDeduplicated`, `toDeduplicatedBy`, `hasDuplicates` and `overlaps` of `array` to skip holes, and `array.pluck` to keep them, instead of reading `undefined`
