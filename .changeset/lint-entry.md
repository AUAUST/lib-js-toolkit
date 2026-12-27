---
"@auaust/toolkit": patch
---

- Add `@auaust/toolkit/eslint`, an ESLint plugin whose `preferences` pack reports static natives a helper covers, as `Math.max` or `Object.keys`, and replaces them with the helper and its import
- Add the lint rule `prefer-sleep`, in the `preferences` pack of `@auaust/toolkit/eslint`, replacing a promise that only waits for `setTimeout` with `sleep`
- Add the lint rule `no-redundant-to-promise`, in a new `recommended` pack of `@auaust/toolkit/eslint`, removing `toPromise` from a value awaited at once
