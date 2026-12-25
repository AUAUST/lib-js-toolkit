---
"@auaust/toolkit": patch
---

- Fix `deepEquals` ignoring array holes
- Fix `on` passing an index and an array to the arguments it resolves
- Fix `isAsyncFunction`, `isGeneratorFunction` and `isAsyncGeneratorFunction` accepting tagged objects that are not functions
- Fix `isCallable` accepting an object whose `callable` member is not a function
- Fix `compare` taking names custom operators inherit, such as `toString`, for operators
- Fix `deprecate` naming no function, or the wrong one, for anonymous functions and callables
- Fix the error `applyWith` and `toFunction` throw for objects that do not convert to a string
- Fix `inspect` marking rejected promises as handled and reading the `constructor` of promises
