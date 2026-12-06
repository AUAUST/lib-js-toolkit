# Scratchpad

- `expose()` has no place in the `object` module: it's a general "set on globalThis" helper, nothing object-specific
  - Open: #136 reads `expose` as building live members of one target; which domain owns a `globalThis` setter?
- Might consider a validated iterator wrapper? i.e. takes an iterator and a predicate and throws on the first value that returns false. Creates a lazily validated sequence, also useful for arrays through a light wrapper with `Array.from`
  - For parity, would create the same for objects
  - Similar semantics as `filter` on both sides
  - Consider a `ValidationError`? Or does it fall under simple assertions? i.e. "iterable.assert(it, isBoolean)"
    - `assertAll` or `assertEach` in the `assert` module might make sense as well? kind of in-between
  - Open: #119 settled `AssertionError` for assertions; a `ValidationError` needs a reason to differ.

===

Feedback from engrenage, 2026-11-25, awaiting the Compass (#327) on scope

- `constant()` deep freeze with deeply readonly types: `general.constant` already exists with another meaning; needs another name.
- A `semver` domain built on functions.
- A tree painter for text output.
- A `successful()` wrapper: semantics unstated; overlaps `attempt`, `attemptAsync`, `tryCall`.

===

`compose.when(condition, property, value)` and `compose.when(condition, assignable)`

`condition` = `!!value(condition)` -> a callable is resolved

`compose.when(condition, property, value)` = `if (condition) { target[propery] = value }`

`compose.when(condition, assignable)` = `if (condition) { assign(target, assignable) }`

===

The composer creates property descriptors and "bundles" objects by the end. It might make sense to have a simple version that has roughly the same interface but instead changes the object directly. This way, the above `.when` examples could quite literally be implemented as the example snippet instead of going through the overhead of descriptors + assignments.

- Open: `doCompose` already defines properties on a given base (`compose.ts:136-150`), so the overhead is descriptors, not bundling; does a mutating variant still pay off, and does `when` belong in #136?
