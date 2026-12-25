---
"@auaust/toolkit": minor
---

- Change! `cache` to cache primitive keys by default, as `cacheAsync` does
  Migrate: pass `cachePrimitives: false` to a `cache` call relying on primitive keys being recomputed or not retained.
- Change the members of functions made by `cacheAsync` to be non-enumerable, as those of `cache`
