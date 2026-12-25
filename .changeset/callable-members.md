---
"@auaust/toolkit": patch
---

- Fix the types of `callMethod`, `applyMethod`, `memberValue`, `array.map`, `array.transform` and `iterable.map` for a `Callable` member given by name: its arguments, refused so far, are checked, and its result is no longer `never`
