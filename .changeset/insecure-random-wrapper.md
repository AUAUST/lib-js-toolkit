---
"@auaust/toolkit": patch
---

- Change `insecureRandom` to call `Math.random` on each call instead of aliasing it, so it follows a later replacement of `Math.random`
