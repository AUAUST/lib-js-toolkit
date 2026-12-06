---
"@auaust/toolkit": minor
---

- Change! `call` and `apply` forward a receiver equal to themselves like any other, instead of treating it as none
  Migrate: Pass `undefined` instead of `call` or `apply` as the receiver.
