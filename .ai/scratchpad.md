# Scratchpad

- `tap()` should be documented
- `now()` should be exposed from the root
- `expose()` has no place in the `object` module: it's a general "set on globalThis" helper, nothing object-specific
- `splitFirst` and all other string operators that have reasonable ways to support that should be strongly typed; i.e. `splitFirst("foo,bar", ",")` is typed as `["foo", "bar"]`, not the generic `[string, string | undefined]`; this also means that `undefined` must be removed when we know the substring exists at compile time `splitFirst(str as `@auaust/${string}`)` should type `["@auaust", string]`
- Might consider a validated iterator wrapper? i.e. takes an iterator and a predicate and throws on the first value that returns false. Creates a lazily validated sequence, also useful for arrays through a light wrapper with `Array.from`
  - For parity, would create the same for objects
  - Similar semantics as `filter` on both sides
  - Consider a `ValidationError`? Or does it fall under simple assertions? i.e. "iterable.assert(it, isBoolean)"
    - `assertAll` or `assertEach` in the `assert` module might make sense as well? kind of in-between
- `defined()` must be a bare alias of `ensureNotNullish()` instead of a wrapper, the message moving over there
- `String.raw` must be exposed
- `@root` tags aren't trimmed from built declaration
- `array|object|iterable.only()`: returns the only value of the owner, only if that owner contains only one value: i.e. conceptually array.length === 1 ? return array[0] : throw xxx; tbd: whether it has a custom error, a range error, a type error, assertion error? for objects, only own key? only enumerable key? what about symbol? or `object.only(obj, "key")` and returns the key only only if it's own and there are no other? for an iterable, means that it must be done after the first value; also, does it throw or return undefined? or both exists? could find a naming convention shared by string prefix/suffix as well (they have "string as is if missing", "undefined if missing", maybe we canonicalise the pattern globally)
- i'd be interested in a special build of toolkit that is aimed for validation: it would wrap all the native methods that exist and record all calls to them at runtime and expose a way to retrieve these. this way, we could execute i.e. a test suite with that special import source and get back a list of where non-toolkit methods were used; could be a built time transform derived from the `@tags` that define what they replace, and each helper itself would disable registration. -> this might however be an overkill, brittle and over-engineered replacement to a type-aware lint rule, derived from the same facts
- `iterable.last()` should iterate over an iterator, keeping only the previous returned value and returning it when the iteration completes. this way, the last entry can be found without allocating an array + `.at(-1)`. Should also support `iterable.at()` with the same pattern. `array.last()` would be added for parity, as well as `array.at()`. `iterable.at()` with a negative number could work by implemmenting a kind of ring buffer of `-negativeIndex` length
- we might consider a data structure layer that provides a few simple primitives like a ring buffer; it should not turn toolkit into a design pattern library, but a few simple logical wrappers might help. it would be within the same "complexity" threshold as `cache()` and `pipe()` for example.

===

Feedback from engrenage, 2026-11-25

**Bugs and typing defects**

- `empty`: `!empty(v)` doesn't remove `undefined`. With `string[] | undefined` it narrows to `(string[] & []) | undefined`. The expected result is `string[]`, ideally a non-empty tuple (BL-d98d8b).
- `isArray`: it narrows to `any[]`, which a readonly list isn't assignable to, so engrenage keeps its own guard in `flattenExtensions.ts` (BL-2fdd18 and a `@debt` marker).
- Build config: `ProtocolRegistry` uses the disposable and float16 globals (`Symbol.dispose`, `Math.f16round`), which toolkit's TypeScript config doesn't declare. Toolkit needs the `disposable` and `float16` `src.apis` groups (BL-8ba8a9).
- Empty module entries produce `.d.mts` files that fail `typecheck:dist` (BL-102287).

**Missing helpers, mostly with a local workaround in engrenage**

| Area        | Wanted                                                                          | Source    |
| ----------- | ------------------------------------------------------------------------------- | --------- |
| Errors      | an error domain for thrown `unknown` values                                     | BL-f91446 |
| Errors      | an `isError` guard (open question: whether it covers cross-realm errors)        | BL-719310 |
| Errors      | a `successful()` wrapper                                                        | BL-535832 |
| Errors      | re-throwing with a better message and `{ cause }`, repeated in 5 places         | BL-35fd7d |
| Debug       | `describe()` plus a debug-representation protocol                               | BL-72ebe8 |
| Objects     | `constant()`, a deep freeze with deeply readonly types                          | BL-ed9073 |
| Objects     | `hasValue(obj, key, value)`                                                     | BL-c95e67 |
| Strings     | a natural comparator (engrenage has its own `compareNaturally`)                 | BL-2ff152 |
| Strings     | `splitWords` (the naming lint rule splits words by hand)                        | BL-2e0823 |
| Collections | an "exactly one element" helper                                                 | BL-b09e80 |
| Versions    | a `semver` domain built on functions, not classes                               | BL-747462 |
| Text        | a tree painter for text output (engrenage has its own in `formatRecordTree.ts`) | MI-e263e1 |

**Feedback on existing helpers**

- `unaccent` was rejected for matching: it decomposes text with NFKD where NFD was needed, and its per-character spread is too slow (DS-7778a8).

===

For the project Compass: it should mention that toolkit provides tools that act at the code level; i.e. it doesn't provide language support (markdown parsing, yaml, ...) but only generic concepts and patterns that mimmick and improve native primitive features. It also provides generic helpers that are bigger than what the language itself would provide: merging, data structure primitives, measure helpers, object composition. While this already enters "features" with a clear vision of how it should be used, it remains generic in the sense that it isn't tuned for any particular use case but simply provides higher level helpers that can be used by various tools. It favors composition over configuration: when a help is "a category" that might support various use cases, it prefers having split helpers for each implementation rather that options to tweak one: `cache` and `cacheAsync` over `cache(..., { async: boolean })`, `merge` and `deepMerge` over `merge(..., { deep: boolean })`. Options are passed when the variants are open: generic input, varying length parameter, ... Shared logic gets extracted into lower lever utils, themselves public when they implement a real use case that would be useful outside what wraps it; for example, a caching primitive that `cache` and `cacheAsync` rely on, the latter adding the asynchronous handling layer. This should obviously be rephrased and densified so that the Compass only carries the essence, trimmed of examples.

===

`compose.when(condition, property, value)` and `compose.when(condition, assignable)`

`condition` = `!!value(condition)` -> a callable is resolved

`compose.when(condition, property, value)` = `if (condition) { target[propery] = value }`

`compose.when(condition, assignable)` = `if (condition) { assign(target, assignable) }`

===

The composer creates property descriptors and "bundles" objects by the end. It might make sense to have a simple version that has roughly the same interface but instead changes the object directly. This way, the above `.when` examples could quite literally be implemented as the example snippet instead of going through the overhead of descriptors + assignments.
