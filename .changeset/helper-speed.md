---
"@auaust/toolkit": patch
---

- Fix `trim` and `trimEnd` with characters, `increment` and `decrement` taking quadratic time on a long run inside the string
- Change `toArray`, `parseArray` and the array helpers taking any iterable to read sets and map iterators faster
- Change `toDeduplicated`, `clone`, `equals`, `deepEquals`, `sortBy`, `capitalizeWords`, `uncapitalizeWords`, `truncateEnd` and `truncateStart` to run faster
- Change `toDeduplicated` to return a plain array for an instance of an `Array` subclass
