---
"@auaust/toolkit": minor
---

- Change! `constant(x)` to return `x` deeply frozen instead of a function returning `x`, accepting only primitives, arrays, plain objects and already frozen objects, and throwing a `TypeError` naming the first rejected path
  Migrate: replace each `constant(x)` call with `() => x`.
- Add `object.traverse`, visiting a value and, depth-first, the own properties of each object its visitor enters, each object once, without invoking accessors
