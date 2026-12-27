---
"@auaust/toolkit": patch
---

- Add `@auaust/toolkit/eslint`, an ESLint plugin whose `preferences` pack reports static natives a helper covers, as `Math.max` or `Object.keys`, with the helper and its import as a fix, or as a suggestion where the helper is typed differently
- Add a pack `preferences-type-checked` to `@auaust/toolkit/eslint`, reporting with type information instance methods a helper covers, as `items.map()` or `name.trim()`, and replacing with the helper those on an object the types show is present, and optional calls as `name?.trim()`, unless that may lose type narrowing or inference
- Add the lint rule `prefer-sleep`, in the `preferences` pack of `@auaust/toolkit/eslint`, replacing a promise that only waits for `setTimeout` with `sleep`
- Add the lint rule `no-redundant-to-promise`, in a new `recommended` pack of `@auaust/toolkit/eslint`, removing `toPromise` from a value awaited at once
- Add the lint rule `no-verbose-composition`, in the `recommended` pack of `@auaust/toolkit/eslint`, replacing helpers combined into what a single one names, as `attempt(f).result` with `tryCall(f)` or `!empty(x)` with `filled(x)`
- Add the lint rule `prefer-type-guard`, in the `preferences` pack of `@auaust/toolkit/eslint`, replacing `typeof` tests with guards, as `typeof x === "string"` with `isString(x)`
- Add the lint rule `prefer-is-error`, in the `preferences` pack of `@auaust/toolkit/eslint`, suggesting `isError(x)` instead of `x instanceof Error`
- Add the lint rule `prefer-negate`, in the `preferences` pack of `@auaust/toolkit/eslint`, suggesting `negate(f)` instead of `(...args) => !f(...args)`
- Add the lint rule `prefer-negated-guard`, in the `preferences-type-checked` pack of `@auaust/toolkit/eslint`, suggesting `isNotString(x)` instead of `!isString(x)` where the type of `x` is a union
- Add the lint rule `prefer-get-or-set`, in the `preferences` pack of `@auaust/toolkit/eslint`, suggesting `getOrSet` instead of a lookup whose fallback is stored back under the same key
- Add the lint rule `prefer-to-deduplicated`, in the `preferences` pack of `@auaust/toolkit/eslint`, suggesting `toDeduplicated(items)` instead of `[...new Set(items)]`
- Add the lint rule `prefer-root-import`, in the `preferences` pack of `@auaust/toolkit/eslint`, merging the imports of helpers the root exports from several entries into one of the root; fixes add the helpers they need to an import of the root the file has, when it exports them
- Add the lint rule `no-immediate-factory-call`, in the `recommended` pack of `@auaust/toolkit/eslint`, replacing a function made by a helper and called at once with its direct form, as `thrower(E)()` with `throw new E()` or `greaterThan(1)(x)` with `x > 1`
- Add the lint rule `no-wasted-list`, in the `recommended` pack of `@auaust/toolkit/eslint`, suggesting `find`, `some` or `filterMap` where a filtered or mapped array is built only to be read, as `first(filter(items, f))`
- Add the lint rule `no-bare-resolver`, in the `recommended` pack of `@auaust/toolkit/eslint`, suggesting `map(items, (item) => value(item))` instead of `map(items, value)`, where `value` and its kin would forward the index
- Add the lint rule `no-redundant-conversion`, in the `recommended` pack of `@auaust/toolkit/eslint`, suggesting the helper giving an array directly, as `map` of `array` instead of `toArray` around the lazy one, or `toSorted(items)` instead of `sort([...items])`
