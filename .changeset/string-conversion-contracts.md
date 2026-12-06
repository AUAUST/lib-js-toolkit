---
"@auaust/toolkit": minor
---

- Fix! `iterable.join` converting a symbol to a string: it now throws a `TypeError`, as `array.join` and `Array.prototype.join` do
  Migrate: convert symbols with `String` before passing them to `iterable.join`.
- Fix! `isSorted`, `sortBy`, `toSortedBy` and the `reverse` option comparing symbols by their string forms: they now throw a `TypeError` when comparing by string forms, as `Array.prototype.sort` does
  Migrate: pass a comparator where items or keys may be symbols.
- Fix `compare`'s `"="` throwing on an object without a conversion hook, such as a null-prototype object: it now compares as an ordinary object does
