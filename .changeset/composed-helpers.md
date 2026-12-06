---
"@auaust/toolkit": minor
---

- Change! The getters and methods `once`, `memoize`, `cache`, `stopwatch` and `defer` add to their result are non-enumerable, as class members
  Migrate: Read these members by name instead of enumerating them with `Object.keys` or a spread.
