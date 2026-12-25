---
"@auaust/toolkit": minor
---

- Change! `flag` to take only a plain object as the options, any other object being the shorthand field
  Migrate: pass options held by a class instance as a plain object.
- Change! the types of `flag` to refuse options with a required field, and a shorthand field that may itself hold a plain object
