---
"@auaust/toolkit": patch
---

- Fix `roundTo` returning floating-point artifacts for a decimal step: `roundTo(0.3, 0.1)` now returns `0.3`
