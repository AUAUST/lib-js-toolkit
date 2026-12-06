---
"@auaust/toolkit": minor
---

- Change! `compose` requires its target as first argument
  Migrate: Replace `compose(...entries)` with `compose({}, ...entries)`, or `compose(create(null), ...entries)` for a null-prototype object.
- Change! `compose` throws a `StateError` when its target already owns an entry's name
  Migrate: Define each name once; assign over an existing member after composing.
- Change! The `composer` entry factories are named `value`, `values`, `getter`, `getters`, `property` and `properties`
  Migrate: Rename `valueComposer(s)`, `getterComposer(s)` and `propertyComposer(s)`; import `* as composer` to read them as `composer.value`.
- Remove! The factories on `compose` (`compose.value`, `compose.getters` and the others)
  Migrate: Call the `composer` entry's factories, `compose.method(s)` becoming `composer.method(s)`.
- Change! Composed getters are non-enumerable, as class getters
  Migrate: Use `composer.property` with `enumerable: true` where a getter must stay enumerable.
- Add `composer.method` and `composer.methods`, defining non-enumerable methods as a class does
- Add skipping of `false`, `null` and `undefined` entries in `compose`, their members typed optional
