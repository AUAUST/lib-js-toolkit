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

`compose.when(condition, property, value)` and `compose.when(condition, assignable)`

`condition` = `!!value(condition)` -> a callable is resolved

`compose.when(condition, property, value)` = `if (condition) { target[propery] = value }`

`compose.when(condition, assignable)` = `if (condition) { assign(target, assignable) }`
