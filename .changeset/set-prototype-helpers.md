---
"@auaust/toolkit": patch
---

- Add `setlike.addIfAbsent`, which adds a value to a set and tells whether it was absent
- Add `object.inherits`, which tells whether a prototype is on an object's prototype chain
- Change `trim`, `trimStart` and `trimEnd` with characters to run faster where the runtime has `RegExp.escape`
