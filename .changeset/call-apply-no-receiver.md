---
"@auaust/toolkit": minor
---

- Change! `call`, `apply`, `attempt`, `attemptAsync`, `tryCall` and `tryCallAsync` ignore their own receiver and invoke the callback with an `undefined` receiver, like `callback(...args)`
  Migrate: Replace `call.call(thisArg, fn, ...args)`, `apply.call(thisArg, fn, args)`, `attempt.call(thisArg, fn)` and methods stored on a holder with `callWith` or `applyWith`.
