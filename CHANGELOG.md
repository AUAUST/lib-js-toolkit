# @auaust/toolkit

## 0.12.0

### Minor Changes

- Change! `toMessage` and `toError` to describe a thrown object by its own string `message`, otherwise by its `String` form, no longer by what `inspect` writes, making both several times smaller in a bundle (33e8cb457)
  - Migrate: where a message must show the fields of a thrown object without a `message`, call `inspect` from `@auaust/toolkit/string` on it.
- Fix `toMessage` and `toError` throwing on an error whose `message` accessor throws, and `isError` throwing on an unreadable object where the runtime lacks `Error.isError` (33e8cb457)

### Patch Changes

- Add `error.hasErrorCode`, which tells whether a value is an error whose `code` is one of the given strings, and narrows `code` to them (7906b1680)
- Fix `trim` and `trimEnd` with characters, `increment` and `decrement` taking quadratic time on a long run inside the string (7bc157261)
- Change `toArray`, `parseArray` and the array helpers taking any iterable to read sets and map iterators faster (7bc157261)
- Change `toDeduplicated`, `clone`, `equals`, `deepEquals`, `sortBy`, `capitalizeWords`, `uncapitalizeWords`, `truncateEnd` and `truncateStart` to run faster (7bc157261)
- Change `toDeduplicated` to return a plain array for an instance of an `Array` subclass (7bc157261)
- Change `inspect`, and through it the failure messages of the `assert` and `ensure` helpers, to render plain objects, class instances and errors faster (a59e2d68a)
- Change `inspect` to render as plain fields a map, set, typed array, weak collection or boxed symbol or bigint whose prototype was replaced by one without a `Symbol.toStringTag` (a59e2d68a)
- Change `randomUint32`, and through it `random`, `randomInteger`, `randomFloat`, `shuffle`, `toShuffled` and `sample`, to draw 256 words from the host at a time: a test mocking `crypto.getRandomValues` one word at a time must fill the whole array (4cfe510db)
- Fix `randomUint32` returning `0` once after the host's generator failed on its first draw (4cfe510db)
- Add `setlike.addIfAbsent`, which adds a value to a set and tells whether it was absent (d0dbb5b22)
- Add `object.inherits`, which tells whether a prototype is on an object's prototype chain; it takes the prototype, as `Animal.prototype`, and refuses the class (d0dbb5b22)
- Change `trim`, `trimStart` and `trimEnd` with characters to run faster where the runtime has `RegExp.escape` (d0dbb5b22)

## 0.11.2

### Patch Changes

- Change helpers taking a callback or a member name, as `filter`, `find`, `map` and `value`, to weigh about 20 to 45% less when bundled alone, and `trim`, `trimStart` and `trimEnd` about half (5694d3f62)
- Change the error of helpers given the name of a method an item lacks, as `map(items, "missing")`, to name that method (5694d3f62)
- Fix the lint rules of `@auaust/toolkit/eslint` suggesting a helper that behaves differently for calls it does not take, as `remove(text, pattern, "_")` for `text.replaceAll(pattern, "_")` or `unaccent(text, "NFC")` for `text.normalize("NFC")` (7e86ff579)

## 0.11.1

### Patch Changes

- Add `@auaust/toolkit/eslint`, an ESLint plugin whose `preferences` pack reports static natives a helper covers, as `Math.max` or `Object.keys`, with the helper and its import as a fix, or as a suggestion where the helper is typed differently (0fd456c6e)
- Add a pack `preferences-type-checked` to `@auaust/toolkit/eslint`, reporting with type information instance methods a helper covers, as `items.map()` or `name.trim()`, and replacing with the helper those on an object the types show is present, and optional calls as `name?.trim()`, unless that may lose type narrowing or inference (0fd456c6e)
- Add the lint rule `prefer-sleep`, in the `preferences` pack of `@auaust/toolkit/eslint`, replacing a promise that only waits for `setTimeout` with `sleep` (0fd456c6e)
- Add the lint rule `no-redundant-to-promise`, in a new `recommended` pack of `@auaust/toolkit/eslint`, removing `toPromise` from a value awaited at once (0fd456c6e)
- Add the lint rule `no-verbose-composition`, in the `recommended` pack of `@auaust/toolkit/eslint`, replacing helpers combined into what a single one names, as `attempt(f).result` with `tryCall(f)` or `!empty(x)` with `filled(x)` (0fd456c6e)
- Add the lint rule `prefer-type-guard`, in the `preferences` pack of `@auaust/toolkit/eslint`, replacing `typeof` tests with guards, as `typeof x === "string"` with `isString(x)` (0fd456c6e)
- Add the lint rule `prefer-is-error`, in the `preferences` pack of `@auaust/toolkit/eslint`, suggesting `isError(x)` instead of `x instanceof Error` (0fd456c6e)
- Add the lint rule `prefer-negate`, in the `preferences` pack of `@auaust/toolkit/eslint`, suggesting `negate(f)` instead of `(...args) => !f(...args)` (0fd456c6e)
- Add the lint rule `prefer-negated-guard`, in the `preferences-type-checked` pack of `@auaust/toolkit/eslint`, suggesting `isNotString(x)` instead of `!isString(x)` where the type of `x` is a union (0fd456c6e)
- Add the lint rule `prefer-get-or-set`, in the `preferences` pack of `@auaust/toolkit/eslint`, suggesting `getOrSet` instead of a lookup whose fallback is stored back under the same key (0fd456c6e)
- Add the lint rule `prefer-to-deduplicated`, in the `preferences` pack of `@auaust/toolkit/eslint`, suggesting `toDeduplicated(items)` instead of `[...new Set(items)]` (0fd456c6e)
- Add the lint rule `prefer-root-import`, in the `preferences` pack of `@auaust/toolkit/eslint`, merging the imports of helpers the root exports from several entries into one of the root; fixes add the helpers they need to an import of the root the file has, when it exports them (0fd456c6e)
- Add the lint rule `no-immediate-factory-call`, in the `recommended` pack of `@auaust/toolkit/eslint`, replacing a function made by a helper and called at once with its direct form, as `thrower(E)()` with `throw new E()` or `greaterThan(1)(x)` with `x > 1` (0fd456c6e)
- Add the lint rule `no-wasted-list`, in the `recommended` pack of `@auaust/toolkit/eslint`, suggesting `find`, `some` or `filterMap` where a filtered or mapped array is built only to be read, as `first(filter(items, f))` (0fd456c6e)
- Add the lint rule `no-bare-resolver`, in the `recommended` pack of `@auaust/toolkit/eslint`, suggesting `map(items, (item) => value(item))` instead of `map(items, value)`, where `value` and its kin would forward the index (0fd456c6e)
- Add the lint rule `no-redundant-conversion`, in the `recommended` pack of `@auaust/toolkit/eslint`, suggesting the helper giving an array directly, as `map` of `array` instead of `toArray` around the lazy one, or `toSorted(items)` instead of `sort([...items])` (0fd456c6e)

## 0.11.0

### Minor Changes

- Add bigint support to `number.isMultipleOf`, for two bigints (f0e754b61)
- Change! `number.isMultipleOf` to throw a `TypeError` for operands that are not two numbers or two bigints (f0e754b61)
- Change `number.isBetween` to accept numbers and bigints together (f0e754b61)
- Change! `predicate.between` to compare numbers with bigints instead of giving `false` (f0e754b61)
- Change! `cache` to cache primitive keys by default, as `cacheAsync` does (ae12b28e5)
  - Migrate: pass `cachePrimitives: false` to a `cache` call relying on primitive keys being recomputed or not retained.
- Change the members of functions made by `cacheAsync` to be non-enumerable, as those of `cache` (ae12b28e5)
- Fix the casing types failing to compile for literals of about a hundred words (a9d27852c)
- Fix the types of helpers joining with a union separator mixing its members in one result (a9d27852c)
- Remove! `false` from the `pad` option of `string.increment` and `string.decrement` (a9d27852c)
  - Migrate: Omit `pad`, or pass `0`.
- Add a property name as the mapper of `array.flatMap` and `iterable.flatMap`, flattening that member of each item (2a18f09f4)
- Change! the callbacks given to `map`, `filter`, `flatMap`, `forEach`, `some`, `every`, `find`, `findIndex`, `findLast` and `findLastIndex` of `array` to receive the item and its index alone, no longer the array (2a18f09f4)
- Change! `object.map`, `object.mapKeys` and `object.mapValues` to visit own enumerable keys, symbols included, whatever mappers they take: inherited and non-enumerable keys are no longer copied, and symbol keys reach the key mapper (2a18f09f4)
- Change! the types of `object.transform` to give numeric keys as strings, as `object.transformKeys` does (2a18f09f4)
- Change! the `when` helpers built on a guard to return `null` for a `null` true branch, instead of the candidate (df453e5cd)
  - Migrate: pass `undefined` to keep the candidate.
- Change! `propertyEquals` to match `NaN` with `NaN` (df453e5cd)
- Change the members of functions made by `debounce`, `throttle` and `overload` to be non-enumerable, as those of `cache` (df453e5cd)
- Change `pipeComparator` to resolve a callable transform once, at creation (df453e5cd)
- Change `diamondBy` to accept a callable object (df453e5cd)
- Change! `flag` to take only a plain object as the options, any other object being the shorthand field (d6f4dfef3)
  - Migrate: pass options held by a class instance as a plain object.
- Change! the types of `flag` to refuse options with a required field, and a shorthand field that may itself hold a plain object (d6f4dfef3)
- Change! the types of `object.flatten` to flatten nested interfaces and classes without methods, as it does at runtime for plain objects (1fb51cdee)
- Remove! `match` (72eab80bd)
  - Migrate: replace each call with `if` statements, a `switch` or a chain of `when` helpers.
- Change `sortBy`, `toSortedBy` and `diamondBy` to throw a `TypeError` for a key that is neither a function nor a property key (52fa91d08)
- Change! `partition`, `difference`, `intersection`, `filterMap`, `groupBy`, `keyBy`, `pullBy`, `deduplicate`, `deduplicateBy`, `toDeduplicated`, `toDeduplicatedBy`, `hasDuplicates` and `overlaps` of `array` to skip holes, and `array.pluck` to keep them, instead of reading `undefined` (52fa91d08)
- Change! `pipe` and `pipeAsync` to wrap an error thrown by a step's condition in a `PipelineError`, its `fn` being the condition (44d3eb5d8)
  - Migrate: where a condition's own error is caught, read it from the `cause` of the `PipelineError`.
- Change! `array.sample` to skip holes, which no longer count as positions (54705cbec)
- Add `string.splitChars`, also `string.chars`, splitting a string into user-perceived characters (8ccd688fd)
- Change! the supported environments to those with the features Baseline counted as widely available on 1 November 2026, now including `Intl.Segmenter` (8ccd688fd)
- Add `error.toMessage`, giving the message of any thrown value (b2a719d4f)
- Change! `error.toError` to write the message of a thrown object or array as `inspect` does, no longer calling its conversion hooks (b2a719d4f)
- Remove! the types `IfAny`, `IfNever` and `IfUnknown` (691276761)
  - Migrate: use `IsAny`, `IsNever` and `IsUnknown`, passing the tested type as third argument where it was omitted.
- Remove! the type `ResolvedCallable` (691276761)
  - Migrate: use `CallSignature`.
- Remove! the types `ExtractLiteral`, `FlatEntries`, `Is`, `IsNumericString`, `MaybeArrayElement`, `MaybeFn`, `NullaryFn`, `ReadonlyFunction`, `ReadonlyRecord`, `ValueOrMaybeAsyncFn`, `WithParameters`, `WithReturnType` and `WithThisParameter` (691276761)
- Remove! the types `CamelCasedWords`, `CapitalizedWords`, `LowercaseWords`, `CapitalizedJoinedWords` and `LowercaseJoinedWords` of `string` (691276761)

### Patch Changes

- Add `predicate.arrayOf`, building a type predicate for arrays whose items all pass another (1a8fdd809)
- Add `async.awaitAllSettled`, resolving to the fulfilled values and the rejection reasons of an iterable's promises (718d0c600)
- Fix the types of `callMethod`, `applyMethod`, `memberValue`, `array.map`, `array.transform` and `iterable.map` for a `Callable` member given by name: its arguments, refused so far, are checked, and its result is no longer `never` (41cda792f)
- Change the default messages of `ensure` and `ensure.not` to name the received value (759f5771c)
- Change the messages for an invalid count in `array.sample` and `random.randomIntegers`, and an invalid length in `string.randomString`, to the wording `count` uses (759f5771c)
- Fix `readonly` and `readonly.isReadonly` throwing on the proxy of a frozen, sealed or non-extensible object (c8ea7ebd1)
- Fix writes to a readonly object without a prototype throwing a conversion error instead of `ReadonlyError` (c8ea7ebd1)
- Change `assert`, `ensure`, `expose`, `readonly`, `hasOwn`, `unaccent`, `BUILD` and the `guard` and `string` constants to be dropped by bundlers when unused (c8ea7ebd1)
- Change the casing helpers to resolve their options once (c8ea7ebd1)
- Fix `deepEquals` ignoring array holes (89ccddc28)
- Fix `on` passing an index and an array to the arguments it resolves (89ccddc28)
- Fix `isAsyncFunction`, `isGeneratorFunction` and `isAsyncGeneratorFunction` accepting tagged objects that are not functions (89ccddc28)
- Fix `isCallable` accepting an object whose `callable` member is not a function (89ccddc28)
- Fix `compare` taking names custom operators inherit, such as `toString`, for operators (89ccddc28)
- Fix `deprecate` naming no function, or the wrong one, for anonymous functions and callables (89ccddc28)
- Fix the error `applyWith` and `toFunction` throw for objects that do not convert to a string (89ccddc28)
- Fix `inspect` marking rejected promises as handled and reading the `constructor` of promises (89ccddc28)
- Fix `clone`, `pick`, `omit`, `pull` and `flatten` turning an own `__proto__` key into the prototype of their result (4c60719db)
- Fix `iterable.range` accumulating rounding errors, and never ending past the safe integers (4c60719db)
- Fix `maplike.insert` and `setlike.insert` failing to name a taken key or value that does not convert to a string (4c60719db)
- Fix `transformValues` copying inherited keys onto its target (4c60719db)
- Change `object.insert`, `maplike.insert` and `setlike.insert` to throw a `StateError`, still a `TypeError`, for a taken key or value (4c60719db)
- Change `has` and `hasValue` to accept primitive targets instead of throwing (4c60719db)
- Change `array.join` and `array.flatJoin` to throw a `TypeError` for a separator that is not a string (4c60719db)
- Change `retain`, `pullBy`, `collapse`, `shuffle`, `sortBy`, `deduplicate` and `deduplicateBy` of `array` to throw a `TypeError` for a value that is not an array (4c60719db)
- Change `mapValues` to reject a `null` transformer (4c60719db)
- Fix the type `IsUnknown` accepting `any` (4c60719db)
- Fix the type `IsLiteral` ignoring boolean and bigint literals (4c60719db)
- Fix the type `StringToNumber` giving `number` for non-canonical numeric strings, such as `"01"` (4c60719db)
- Fix the type `MinLengthTuple` recursing endlessly for a negative length (4c60719db)
- Add `duplicates` and `duplicatesBy` to `array` and `iterable`, giving the first repeat of each repeated item or key (aea0e3411)
- Add `keyByToMap` and `groupByToMap` to `array` and `iterable`, keying or grouping into a `Map` with keys of any type (aea0e3411)
- Change the published declarations to describe the contract of every export (2901c4639)
- Fix bundles keeping bare reads of `Array.from`, `String.raw` and `RegExp.escape` from unused helpers (97a134dec)
- Fix the types of `object.map`, `object.mapKeys`, `object.transform` and `object.transformKeys` for a record of key mappings: a key mapped to `undefined` is left out, a union of mappings gives each of its keys, and a key the record may not hold keeps its name (dc638043f)
- Add `when.createWhenNot`, and the `whenNotUndefined`, `whenNotNull` and `whenNotNullish` conditionals, mapping a value only when it is present (91a9753d3)

## 0.10.1

### Patch Changes

- Add `array.assemble`, concatenating arrays and other iterables into a new array while skipping `false`, `null` and `undefined` parts (5978c8021)
- Add `array.flatJoin`, joining the leaves of an array nested to any depth into a string while keeping strings whole (afe91d584)
- Add `iterable.flatJoin`, joining the leaves of an iterable nested to any depth into a string while keeping strings whole (afe91d584)
- Add `object.defined`, copying an object without its `undefined` values and typing keys that may be `undefined` as optional (a969e1cf1)

## 0.10.0

### Minor Changes

- Fix! `isArray`, `assertArray`, `ensureArray` and `whenArray` narrowing a union to `any[]`: they now narrow to its array members, keeping item types and readonly; `unknown` still narrows to `any[]` (d707f245a)
  - Migrate: copy a readonly array before mutating it where a guard used to narrow it to `any[]`.
- Add the `ArrayMember` type, the part of a type `isArray` narrows to (d707f245a)
- Fix! `iterable.join` converting a symbol to a string: it now throws a `TypeError`, as `array.join` and `Array.prototype.join` do (77c127fca)
  - Migrate: convert symbols with `String` before passing them to `iterable.join`.
- Fix! `isSorted`, `sortBy`, `toSortedBy` and the `reverse` option comparing symbols by their string forms: they now throw a `TypeError` when comparing by string forms, as `Array.prototype.sort` does (77c127fca)
  - Migrate: pass a comparator where items or keys may be symbols.
- Fix `compare`'s `"="` throwing on an object without a conversion hook, such as a null-prototype object: it now compares as an ordinary object does (77c127fca)

### Patch Changes

- Add `array.deduplicateBy`, removing in place each item whose key, read by a function or a property name, an earlier item already gave (58f2e80c2)
- Add `array.toDeduplicatedBy`, copying from any iterable but a string the first item per key, read by a function or a property name (58f2e80c2)
- Add the `@auaust/toolkit/error` module (fae9164d3)
- Add `isError`, telling native errors from any realm apart from any other value, error-shaped objects included; it is `Error.isError` itself where the runtime has it (fae9164d3)
- Add `toError`, returning an error as is and wrapping any other thrown value in an `Error` whose message is its `string.toStringOrTag` conversion and whose `cause` is the value (fae9164d3)
- Add `assertError`, `ensureError` and `whenError`, with their `assert.isError`, `ensure.isError` and `when` entry forms (fae9164d3)
- Add `string.toStringOrTag`, converting any value with `String` after `valueOf`, giving its `Object.prototype.toString` tag instead of throwing when it has no conversion hook (fae9164d3)
- Add `iterable.at`, reading the value at an index of an iterable, a negative one counted from the end, without copying it (c76a03b8f)

## 0.9.0

### Minor Changes

- Change! `call`, `apply`, `attempt`, `attemptAsync`, `tryCall` and `tryCallAsync` ignore their own receiver and invoke the callback with an `undefined` receiver, like `callback(...args)` (05771a86b)
  - Migrate: Replace `call.call(thisArg, fn, ...args)`, `apply.call(thisArg, fn, args)`, `attempt.call(thisArg, fn)` and methods stored on a holder with `callWith` or `applyWith`.
- Change! `compose` requires its target as first argument (aeaaa06ad)
  - Migrate: Replace `compose(...entries)` with `compose({}, ...entries)`, or `compose(create(null), ...entries)` for a null-prototype object.
- Change! `compose` throws a `StateError` when its target already owns an entry's name (aeaaa06ad)
  - Migrate: Define each name once; assign over an existing member after composing.
- Change! The `composer` entry factories are named `value`, `values`, `getter`, `getters`, `property` and `properties` (aeaaa06ad)
  - Migrate: Rename `valueComposer(s)`, `getterComposer(s)` and `propertyComposer(s)`; import `* as composer` to read them as `composer.value`.
- Remove! The factories on `compose` (`compose.value`, `compose.getters` and the others) (aeaaa06ad)
  - Migrate: Call the `composer` entry's factories, `compose.method(s)` becoming `composer.method(s)`.
- Change! Composed getters are non-enumerable, as class getters (aeaaa06ad)
  - Migrate: Use `composer.property` with `enumerable: true` where a getter must stay enumerable.
- Add `composer.method` and `composer.methods`, defining non-enumerable methods as a class does (aeaaa06ad)
- Add skipping of `false`, `null` and `undefined` entries in `compose`, their members typed optional (aeaaa06ad)
- Change! The getters and methods `once`, `memoize`, `cache`, `stopwatch` and `defer` add to their result are non-enumerable, as class members (4cbcde192)
  - Migrate: Read these members by name instead of enumerating them with `Object.keys` or a spread.
- Change! `constant(x)` to return `x` deeply frozen instead of a function returning `x`, accepting only primitives, arrays, plain objects and already frozen objects, and throwing a `TypeError` naming the first rejected path (625c65af6)
  - Migrate: replace each `constant(x)` call with `() => x`.
- Add `object.traverse`, visiting a value and, depth-first, the own properties of each object its visitor enters, each object once, without invoking accessors (625c65af6)
- Remove! The `forwarder` module, its `@auaust/toolkit/forwarder` entry and the root `forwarder` namespace (158abad0d)
  - Migrate: Replace `forward(target, ...)` with `composer.compose(target, ...)`, and `forwardMethods(target, source, ...)` with `composer.compose(target, composer.forwardMethods(source, ...))`, likewise for properties; `forward.as` becomes `composer.forwardAs`.
- Remove! The singular `methodForwarder` and `propertyForwarder`, array inputs and the `enumerable` and `configurable` forwarding options (158abad0d)
  - Migrate: Pass each member as its own argument to `composer.forwardMethods` or `composer.forwardProperties`.
- Change! Forwarded methods are non-enumerable, writable data properties always calling the source as `this`; key-sourced ones need the target as `this`, as class methods do (158abad0d)
  - Migrate: Call a key-sourced forwarded method on its target instead of a detached reference.
- Change! Forwarded members are configurable, and forwarded properties throw a `TypeError` when the source rejects a write (158abad0d)
- Fix forwarded properties to throw a `TypeError` when their key source is `null` or `undefined` (158abad0d)

### Patch Changes

- Add `object.deepFreeze`, freezing a value and every object reachable through its own data properties (e83591799)
- Fix `DeepReadonly` turning primitives into `never` and functions into objects that cannot be called, keeping both as they are at every level (41a2bc274)
- Fix `hasOwn` narrowing a declared or indexed property to `unknown`: the narrowed property now keeps the target's value type, without `undefined` for an optional property (acdef90d3)
- Fix `ObjectEntry<object>` resolving to `never`: an object with no known keys now gives `[string, unknown]` entries, so `entries` on an `object` is typed (08c9ff6a9)
- Change the keyer overload of `flatten` to accept any `object` target (08c9ff6a9)
- Add an optional `Method` parameter to `MethodName`, keeping only the names of methods fitting that callee shape (08c9ff6a9)
- Change `every` from `@auaust/toolkit/iterable` to return a plain `boolean` over a one-shot iterator, a type predicate no longer narrowing a source the call consumes (08c9ff6a9)
- Change `insecureRandom` to call `Math.random` on each call instead of aliasing it, so it follows a later replacement of `Math.random` (142807988)
- Add `natural`, a comparator ordering strings in natural order, so `"file2"` sorts before `"file10"`, with the same result on every host (e791032d8)
- Add `only` to `@auaust/toolkit/array`, returning an array's single item, or `undefined` when it holds none or several (642323000)
- Add `only` to `@auaust/toolkit/iterable`, returning an iterable's single value, or `undefined` when it yields none or several, reading at most two values and closing the source (642323000)
- Add `partition` to `@auaust/toolkit/array`, splitting items into those a predicate accepts and the rest, a type guard narrowing both sides (6fbc6b42f)
- Add `partition` to `@auaust/toolkit/iterable`, splitting values into arrays of those a predicate accepts and the rest, a type guard narrowing both sides (6fbc6b42f)
- Fix `pipeCompare` to compare transformed values by SameValueZero, so values both transformed to `NaN` are equal (b20cfa0c4)
- Add `matches` to `@auaust/toolkit/predicate`, building a type guard telling whether a string matches a regular expression, never reading or changing its `lastIndex` (d662afecf)
- Fix `roundTo` returning floating-point artifacts for a decimal step: `roundTo(0.3, 0.1)` now returns `0.3` (71ba99cb6)
- Add `single` to `@auaust/toolkit/array`, returning an array's only item and throwing a `RangeError` when it holds none or several (8da2abb5d)
- Add `single` to `@auaust/toolkit/iterable`, returning an iterable's only value and throwing a `RangeError` when it yields none or several, reading at most two values and closing the source (8da2abb5d)
- Add `only` to `@auaust/toolkit/object`, returning an object's only own enumerable string-keyed entry as a `[key, value]` pair, or `undefined` when it has none or several (8da2abb5d)
- Add `single` to `@auaust/toolkit/object`, returning an object's only own enumerable string-keyed entry as a `[key, value]` pair and throwing a `RangeError` when it has none or several (8da2abb5d)
- Add `now` to the root entry (08466df72)
- Change `defined` to be the same function as `ensureNotNullish`, its default error message now ending with the received value (08466df72)
- Add `string.raw`, the native `String.raw` (08466df72)
- Add `object.hasValue` and `object.hasOwnValue`, checking that a key, inherited or own, holds a value by SameValueZero (08466df72)
- Fix `after`, `debounce` and `sleep` firing almost at once on a delay above 2^31 - 1 milliseconds, `Infinity` included: they now throw a `RangeError` (33b0dc27b)
- Add `uniqueBy` to `@auaust/toolkit/iterable`, lazily yielding the first value per key a function or property name derives, keys compared by SameValueZero (4a8e0f62b)

## 0.8.0

### Minor Changes

- Add `applyWith(callback, thisArg, args)` and `callWith(callback, thisArg, ...args)`, calling a function or `Callable` with an explicit receiver, in place of `apply.call` and `call.call` (5c9da0d)
- Change the casing helpers' types to literal results (8fe0658)
- Change! `splitFirst` and `splitNth` to return `[string, undefined]` for a missing needle or occurrence, and `splitLast` to return `[undefined, string]` (baf55c4)
- Change! the names of `removePrefix` and `removeSuffix` to `withoutPrefix` and `withoutSuffix` (baf55c4)
  - Migrate: rename `removePrefix` to `withoutPrefix` and `removeSuffix` to `withoutSuffix`
- Add `afterPrefix` and `beforeSuffix` (baf55c4)

### Patch Changes

- Add `array.chunk` and `iterable.chunk` (8aed0e9)
- Change the name of the function `attempt` and `attemptAsync` call to `fn` (689c391)
- Add a named result type for each casing helper (618fee9)
- Change `ConstantCased` to widen to `string` for out-of-precision literals (7f299c2)
- Add `fail` and `unreachable` (28ea306)
- Add `UnreachableError` (28ea306)
- Change the name of the kept function in function wrappers to `closure` (13b0151)
- Add `fromEntries` as the canonical name of `record` (54ce27a)
- Add `plain` as an alias of `toNullPrototype` (54ce27a)
- Change! `overload` trap keys to the `TrapName` type, rejecting other keys (589a45a)
- Change `OverloadTraps` to omit non-trap keys instead of typing them `never` (589a45a)
- Add `randomIntegers` and a lazy random integer iterator (78967fd)
- Fix `pipe`, `pipeAsync`, `spy`, `throttle` and `voided` not invoking a function that has its own `call` or `apply` property (44ce213)
- Change the trim and casing helpers to accept the canonical option alone (f65eed1)
- Add `toConstantCase` and `toWordCase` (9ac0429)
- Add the `LowerLetter` and `UpperLetter` types (5b8ac47)
- Add the `Writable` type (3649e0c)

## 0.7.1

### Patch Changes

- Change `oneOf` to match candidates in constant time (c7f4e0f)

## 0.7.0

### Minor Changes

- Change! `async.awaitAll` to resolve any non-array iterable to an array of its settled values, a `Map` resolving to an array of its entries instead of `{}` (439d717)
- Change! `splitWords` and the case converters to break words on every run of characters that are neither letters, marks nor digits, dropping those characters (3b60182)
- Change! `splitWords` and the case converters to remove apostrophes without breaking words (3b60182)
- Change the `iterable.flatMap` mapper to yield bare values it returns instead of throwing, strings included (3269ff9)
- Add `iterable.flat`, flattening an iterable lazily (3269ff9)
- Change! `guard.isNotNullish`, `assert.assertNotNullish` and `ensure.ensureNotNullish` to narrow to `NonNullable<Candidate>`, `unknown` narrowing to `{}` instead of staying `unknown` (388ad1d)
- Add `toCamelCase`, `toPascalCase`, `toKebabCase`, `toSnakeCase`, `toTitleCase`, `toDelimitedCase` and `toSlug`, with their shorthands `camel`, `pascal`, `kebab`, `snake`, `title` and `slug`, and `once`, `debounce`, `throttle`, `sleep` and `freeze` to the root entry (36e6cc3)
- Change! `isSelf` to move from `general` to `object` (36e6cc3)
  - Migrate: import `isSelf` from `@auaust/toolkit/object` or the root instead of `@auaust/toolkit/general`

### Patch Changes

- Add `array.asArray`, reading any non-string iterable as an array (e36a1fd)
- Change `array.map`, `array.flatMap`, `array.filter`, `array.filterMap`, `array.flat`, `array.pluck`, `array.difference`, `array.intersection`, `array.concat` and `array.sample` to accept any iterable but a string, copying it once (adaf909)
- Add `array.from`, exposing `Array.from` (0f0636e)
- Add `array.transform`, mapping an array in place (ffdf0a9)
- Add a property name as the leading filter of `array.filterMap` and `iterable.filterMap` (40b1215)
- Add `object.getTag` and `object.hasTag`, reading the `Object.prototype.toString` tag (516369e)
- Fix `string.toSlug` dropping combining marks with `unaccent: false`, and normalize slugs to NFC so NFC and NFD input give the same slug (3375cf6)
- Add `string.split`, wrapping `String.prototype.split` and typing literal parts as a tuple (9755d69)
- Add the `ValueOrMaybeAsyncFn` type: a value, or a function returning the value or a promise of it (f1fbcfa)

## 0.6.0

### Minor Changes

- Remove! the `method` parameter of `isCallable` (d0b01c4)
  - Migrate: replace `isCallable(value, key)` with `isCallableMember(value, key)`
- Add `isCallableMember`, `assertCallableMember` and `ensureCallableMember`, checking for a callable property under a key (d0b01c4)
- Change! the name of `resolveCallable` to `toFunction`, also exported at the root (bc9a967)
  - Migrate: rename `resolveCallable` to `toFunction`
- Change! the names of `cached`, `cachedAsync` and `memoized` to `cache`, `cacheAsync` and `memoize` (bc9a967)
  - Migrate: rename `cached` to `cache`, `cachedAsync` to `cacheAsync` and `memoized` to `memoize`
- Remove! the `CachedFn` and `MemoizedFn` type aliases (bc9a967)
- Change the names of the functions `cache` and `cacheAsync` return to `cached`, and of the one `memoize` returns to `memoized` (bc9a967)
- Add callable objects to the callbacks `after`, `apply`, `applyMethod`, `callMethod`, `debounce`, `spy` and `throttle` accept (bc9a967)
- Change the name of the function `debounce` returns to `debounced` (bc9a967)
- Change the name of the function `spy` returns to `spied` (bc9a967)
- Change the name of the function `throttle` returns to `throttled` (bc9a967)
- Change! `AsyncCallable` and `AsyncFn` to require a promise result (bc9a967)
- Change! `MaybeAsyncFn` to accept only functions (bc9a967)
- Change `UnknownFn` to accept any arguments (bc9a967)
- Change `isFunction` to narrow to `UnknownFn` (bc9a967)
- Change! the name of the `AsyncCallee` type to `MaybeAsyncCallee` (bc9a967)
  - Migrate: rename `AsyncCallee` to `MaybeAsyncCallee`
- Remove! `frozen` (568f688)
- Change! `sleep` and `after` to reject `NaN` and negative delays (568f688)
- Change! `after`, `apply`, `applyMethod`, `attempt`, `attemptAsync`, `cached`, `cachedAsync`, `call`, `callMethod`, `debounce`, `memoized`, `once`, `resolveCallable`, `spy` and `throttle` to move to `@auaust/toolkit/function` (568f688)
  - Migrate: import them from `@auaust/toolkit/function`
- Change! `defer` and `sleep` to move to `@auaust/toolkit/async` (568f688)
  - Migrate: import them from `@auaust/toolkit/async`
- Change! `transform`, `transformKeys`, `transformValues`, `keyMapper`, `plain`, `readonly` and `expose` to move to `@auaust/toolkit/object` (568f688)
  - Migrate: import them from `@auaust/toolkit/object`
- Change! the names of `mapped`, `mappedKeys` and `mappedValues` to `object.map`, `object.mapKeys` and `object.mapValues` (568f688)
  - Migrate: rename `mapped` to `object.map`, `mappedKeys` to `object.mapKeys` and `mappedValues` to `object.mapValues`
- Change! the name of `object.is` to `isSelf` (568f688)
  - Migrate: rename `object.is` to `isSelf`
- Add the time module (568f688)
- Change! `measure`, `measureAsync`, `now` and `stopwatch` to move to `@auaust/toolkit/time` (568f688)
  - Migrate: import them from `@auaust/toolkit/time`
- Change! `md5` to move to `@auaust/toolkit/string` (568f688)
  - Migrate: import `md5` from `@auaust/toolkit/string`
- Change `constant` and `identity` to infer literal types (f2fbb90)
- Add `deepEquals` (f2fbb90)
- Add `pipeCompare` and `pipeComparator` (f2fbb90)
- Add `diamond` and `diamondBy`, the three-way comparison (f2fbb90)
- Add `numeric`, a numeric comparator (f2fbb90)
- Add the `Is` and `UnknownFn` types (f2fbb90)
- Change `mul` to return 1 without factors (d1543f4)
- Add `roundTo` (d1543f4)
- Change `parseBoolean` to read `"0"` as false (d1543f4)
- Add `randomBoolean` (d1543f4)
- Change! `getOrSet` and `getOrCreate` to ignore inherited properties (4eeb510)
- Change! `has` to throw on primitive targets other than `null` and `undefined` (4eeb510)
- Change! the name of `plain` to `toNullPrototype` (4eeb510)
  - Migrate: rename `plain` to `toNullPrototype`
- Fix generic object inference in `mappedValues` and value-only `mapped` calls (bca6ad2)
- Change! `mappedValues` and value-only `mapped` calls to map every own string and symbol key, non-enumerables included, and exclude inherited keys (bca6ad2)
- Fix `compare` throwing on the `"="` operator when exactly one side is nullish (d91c9d0)
- Change! `debounce` to reject a delay that is not a number (`TypeError`) or is negative (`RangeError`), like `throttle` (d91c9d0)
- Fix `throttle` adding a non-number interval to the cooldown without coercing it (d91c9d0)
- Remove! the `method` parameter of `isFunction` (2c0eedd)
  - Migrate: replace `isFunction(value, key)` with `isMethod(value, key)`
- Add `isMethod`, `assertMethod` and `ensureMethod`, checking for a function-valued property under a key (2c0eedd)
- Remove! `isNaN`, `isFinite`, `isInteger` and `isSafeInteger` from the math entry (b826ffc)
  - Migrate: import them from the guard entry or the root
- Add the guard entry exports (b826ffc)
- Add `isNotNull`, `isNotUndefined`, `isNotNullish`, `isNotBigInt`, `isNotSymbol`, `isNotObject` and `isNotFunction` (b826ffc)
- Add the random module: `random`, `insecureRandom`, `randomInteger` and `randomFloat` (8759abb)
- Remove! `math.random` (8759abb)
  - Migrate: use `random.random`, secure, or `random.insecureRandom`
- Remove! `math.f16round`, outside the supported runtime baseline (8759abb)
- Remove! `Symbol.dispose` and `Symbol.asyncDispose` from `ProtocolRegistry` (8759abb)
- Add `isNonEmptyString` and `isEmptyString` (53ff7e4)
- Change! the names of the whitespace-aware `EmptyString` and `FilledString` types to `BlankString` and `NonBlankString`, `EmptyString` now being `""` (53ff7e4)
  - Migrate: rename `EmptyString` to `BlankString` and `FilledString` to `NonBlankString` where whitespace-only strings must match
- Add `isBlankString` (53ff7e4)
- Add `randomString`, replacing primitive-kit's `strings/random` (53ff7e4)
- Remove! the per-helper subpath exports (b702c32)
  - Migrate: import helpers from the root or from their module entry
- Change! the `protocols` entries to a single `protocol` entry (b702c32)
  - Migrate: import protocols from `@auaust/toolkit/protocol`
- Change! the names of the `countOf` protocol symbol to `countable` and of the `isEmpty` protocol symbol to `emptiable` (b702c32)
  - Migrate: rename `countOf` to `countable` and `isEmpty` to `emptiable`
- Add every module to the root as a namespace (b702c32)
- Add the `array`, `assert`, `async`, `boolean`, `function`, `guard`, `iterable`, `maplike`, `number`, `parse`, `setlike` and `string` entries, empty for now (b702c32)
- Change! `when` to move to the when module, the root `when` becoming the module namespace (a6d4282)
  - Migrate: import `when` from `@auaust/toolkit/when`
- Add `createWhen` (a6d4282)
- Add `whenBigInt`, `whenContainer`, `whenNull`, `whenNullish`, `whenNumeric`, `whenPrimitive`, `whenPropertyKey`, `whenRegisteredSymbol`, `whenScalar`, `whenSymbol` and `whenUndefined` (a6d4282)
- Add `whenString`, `whenEmptyString`, `whenNonEmptyString`, `whenBlankString` and `whenBoolean` (a6d4282)
- Add `whenNumber`, `whenFinite`, `whenInteger`, `whenNaN` and `whenSafeInteger` (a6d4282)
- Add `whenFunction`, `whenCallable`, `whenConstructible`, `whenAsyncFunction`, `whenGeneratorFunction`, `whenAsyncGeneratorFunction`, `whenMethod` and `whenCallableMember` (a6d4282)
- Add `whenObject`, `whenPlainObject`, `whenArray`, `whenArrayLike`, `whenEmptyArray`, `whenNonEmptyArray` and `whenIterable` (a6d4282)
- Add `whenPromise`, `whenPromiseLike` and `whenPropertyComposer` (a6d4282)

### Patch Changes

- Add `isNonEmptyArray` and `isEmptyArray` (89da56a)
- Add `first`, `last` and `at` (89da56a)
- Add `array.keys` (89da56a)
- Add `iterable.join` and `array.join` (89da56a)
- Add `iterable.range` (89da56a)
- Add `isNotArray`, `assertNotArray`, `ensureNotArray`, `array.toArray`, aliased `a`, and `array.parseArray` (73f4718)
- Add `isArrayLike`, `assertArrayLike` and `ensureArrayLike` (5f38f53)
- Add `array.map` (86a462b)
- Add the method-name shorthand to `iterable.map` (86a462b)
- Add `array.filter` (86a462b)
- Add the property-name predicate to `iterable.filter` (86a462b)
- Add `iterable.filterMap` and `array.filterMap` (86a462b)
- Add `iterable.flatMap` and `array.flatMap` (86a462b)
- Add `iterable.pluck` and `array.pluck` (86a462b)
- Add `iterable.concat` and `array.concat` (86a462b)
- Add `array.forEach` (86a462b)
- Add `array.flat` and `array.fill` (1363794)
- Change `array.flat` to stop treating a depth of `-1` as `Infinity` (1363794)
- Add `array.collapse` and `array.toCollapsed`, copying any iterable but a string (1363794)
- Add `array.pull` and `array.pullBy` (1363794)
- Add `array.put` (1363794)
- Add `array.clear` (da3351c)
- Add `array.retain` (da3351c)
- Add `array.overlaps` (da3351c)
- Add `array.sortBy` and `array.toSortedBy` (da3351c)
- Add `array.sort` and `array.toSorted`, copying any iterable but a string (2a84b0b)
- Add `array.reverse` and `array.toReversed`, copying any iterable but a string (2a84b0b)
- Add `array.isSorted` (2a84b0b)
- Add `array.shuffle` and `array.toShuffled`, copying any iterable but a string (bb19bf6)
- Add `array.random` (bb19bf6)
- Add `array.sample`, formerly `randoms` (bb19bf6)
- Add `find`, `every` and `some` to iterable and array (b224fd8)
- Add `iterable.includes` and `array.includes` (b224fd8)
- Add `array.findIndex`, `array.findLast` and `array.findLastIndex` (b224fd8)
- Add `array.indexOf` and `array.lastIndexOf` (b224fd8)
- Add `array.equals` (b224fd8)
- Add `iterable.unique`, `array.deduplicate` and `array.toDeduplicated`, copying any iterable but a string (aaa6697)
- Add `difference` and `intersection` (aaa6697)
- Add `hasDuplicates` (aaa6697)
- Add `keyBy` and `groupBy` (aaa6697)
- Add `async.toPromise`, aliased `awaitable` (2fb132e)
- Add `async.awaitAll`, aliased `concurrent` (2fb132e)
- Add `isNotBoolean`, `assertNotBoolean`, `ensureNotBoolean`, `boolean.toBoolean`, aliased `b`, and `boolean.parseBoolean` (3ed1fbe)
- Add the supported runtimes: Node.js 22 or later and the Widely Available Baseline of 2026-10-30 (96634ca)
- Change a `PipelineError` to keep the original stack of its cause only when the cause has one (96634ca)
- Add the `PropertyDescriptorInput` type, accepted by `object.defineProperty`, `object.defineProperties`, `object.create`, `DefinedProperties`, `DescriptorValue` and the property composers, so descriptor members may be explicitly `undefined` (96634ca)
- Change the `cached`, `memoized` and `stopwatch` options to accept an explicit `undefined` (96634ca)
- Fix composer types for generic key sets, keeping composed keys' declarations (1b6d474)
- Add `string.escapeRegExp` (d1ac4fb)
- Change value-only `mapped` calls to transform function properties (ccc9404)
- Fix `randomFloat` results leaving the finite range near extreme finite bounds (ccc9404)
- Add `AssertionError` (0fa19cc)
- Add the assert entry: `assert`, `not` and one assertion per guard (0fa19cc)
- Add the ensure entry: `ensure`, `not`, `defined` and one ensure helper per guard (0fa19cc)
- Add the `Falsy` type (0fa19cc)
- Change forwarders to accept a property of the target as their source (23796fa)
- Add `isAsyncFunction`, `isGeneratorFunction` and `isAsyncGeneratorFunction` (71519dd)
- Add `isConstructible` (71519dd)
- Add `tryCall` and `tryCallAsync` (71519dd)
- Add `mapArguments` and `mapReturn` (71519dd)
- Add `deprecate` (1b6d3b9)
- Add `thrower` (1b6d3b9)
- Add `defineCallable` (1b6d3b9)
- Add `overload`, dispatching a call on its first argument's type (c9176b9)
- Add the `TypeLeaf`, `TypeChain` and `TypeLeafTypes` types (c9176b9)
- Add `flag`, `sameValueZero` and `valueOf` (f066754)
- Add `is`, the multi-type guard (0b91bc4)
- Add `isPrimitive`, `assertPrimitive` and `ensurePrimitive` (45d3328)
- Add `isScalar` and `isNumeric` (50bb6f3)
- Add `iterable.overlaps` (cb65756)
- Add `isIterable`, `assertIterable`, `ensureIterable`, `iterable.map` and `iterable.filter` (c7491a2)
- Add `object.loosenKeys` (99ea9c0)
- Add `array.loosen` (99ea9c0)
- Add `assertMinLength` and `ensureMinLength` (99ea9c0)
- Add the `MapLike`, `ReadonlyMapLike` and `WritableMapLike` types (21d0e21)
- Add `maplike.getOrSet` (21d0e21)
- Add `maplike.insert` (21d0e21)
- Add `minMax` and `average` (c972ad0)
- Add `toDegrees` and `toRadians` (c972ad0)
- Change method-name types to accept primitives, arrays and unions (4e741fd)
- Change `filter` and `filterMap` to narrow their results with guards wider than the item type (4e741fd)
- Add the `BivariantTypeGuard` type (4e741fd)
- Add `iterable.memoize` and the `MemoizedIterable` type (3f54c20)
- Add the merger module (e1b86ee)
- Add `merger.merge`, recursive, primitive-kit's shallow merge being `object.assign` (e1b86ee)
- Add `merger.toMerged` (e1b86ee)
- Add `merger.lazyMerge` (e1b86ee)
- Add `merger.merger` (e1b86ee)
- Add `isNotNumber`, `assertNotNumber`, `ensureNotNumber`, `number.toNumber`, aliased `n`, and `number.parseNumber` (54d848c)
- Add `isEven` and `isOdd` (b599ec0)
- Add `isMultipleOf` (b599ec0)
- Add `isPositive`, `isNegative` and `isBetween` (b599ec0)
- Add `toFixed`, `toExponential`, `toPrecision` and `toLocaleString` (b599ec0)
- Add `definePropertyIfUnset` (cb49ee0)
- Add `hasKeys` (cb49ee0)
- Add `pick` and `omit` (cb49ee0)
- Add `object.pull` (cb49ee0)
- Add `flatten` (cb49ee0)
- Add `clone` (cb49ee0)
- Add `getPath` (cb49ee0)
- Add `toObject` (cb49ee0)
- Add `object.insert` (657e19a)
- Add `object.filter` (657e19a)
- Add `object.retain` (657e19a)
- Add `object.invert` (657e19a)
- Add `object.fromKeys` (657e19a)
- Add `object.isEnumerable` (657e19a)
- Add `object.ownEnumerableKeys` (657e19a)
- Add `object.view` (2c43ff5)
- Add the predicate module (95299fe)
- Add `negate` (95299fe)
- Add `affirm` (95299fe)
- Add `oneOf` (95299fe)
- Add `allOf`, `anyOf` and `noneOf` (95299fe)
- Add `greaterThan`, `greaterThanOrEqual`, `lessThan` and `lessThanOrEqual` (95299fe)
- Add `between` (95299fe)
- Add `hasProperty` and `propertyEquals` (95299fe)
- Add `instanceOf` (95299fe)
- Add `randomUint32` to the random module (e40ee72)
- Add the `SetLike`, `ReadonlySetLike` and `WritableSetLike` types (16c941a)
- Add `setlike.insert` (16c941a)
- Fix `match` alternating results when a regular expression predicate has the `g` or `y` flag (dd9d43b)
- Change! `compare` with `"="` to compare the resolved values as strings, so `true = 1` and `0 = ""` are `false` (10c0f69)
- Fix a `debounce` call made from inside the debounced callback losing its own arguments (10c0f69)
- Add `toLowerCase` and `toUpperCase` (fdbc276)
- Add `toLocaleLowerCase` and `toLocaleUpperCase` (fdbc276)
- Add `capitalize` and `uncapitalize`, primitive-kit's `decapitalize` being `uncapitalize` (fdbc276)
- Add `capitalizeWords` and `uncapitalizeWords`, primitive-kit's `decapitalizeWords` being `uncapitalizeWords` (fdbc276)
- Add `isNotString`, `assertNotString`, `ensureNotString`, `string.toString`, aliased `s`, and `string.parseString` (cb8017b)
- Add `increment` and `decrement` (673ded4)
- Remove the `keepZero` option of primitive-kit's `decrement`, padding being always kept (673ded4)
- Add `inspect` (8a19e64)
- Add the received value to default assertion messages (8a19e64)
- Change the names of primitive-kit's `ensureStart` and `ensureEnd` to `withPrefix` and `withSuffix` (565ff77)
- Change `concat` and `prepend` to stop converting and filtering their parts (565ff77)
- Add `chunk` (565ff77)
- Add `insert` (565ff77)
- Add `wrap` (565ff77)
- Add `concat` and `prepend` (565ff77)
- Add `withPrefix` and `withSuffix` (565ff77)
- Add `startsWith`, `endsWith` and `includes`, primitive-kit's `contains` being `includes` (f9f6024)
- Add `nthIndexOf`, throwing a `RangeError` for a non-integer position (f9f6024)
- Change `after*`, `before*` and `between` to return `undefined` instead of `""` for a missing needle (c65b990)
- Change the names of primitive-kit's `afterStart` and `beforeEnd` to `removePrefix` and `removeSuffix` (c65b990)
- Change the string helpers to throw a `RangeError` for invalid positions (c65b990)
- Add `afterFirst`, `afterLast` and `afterNth` (c65b990)
- Add `beforeFirst`, `beforeLast` and `beforeNth` (c65b990)
- Add `removePrefix` and `removeSuffix` (c65b990)
- Add `between` (c65b990)
- Add `splitFirst`, `splitLast` and `splitNth` (c65b990)
- Change the names of primitive-kit's `only` and `mapReplace` to `retain` and `replaceEach` (e04c140)
- Add `trim`, `trimStart` and `trimEnd` (e04c140)
- Add `padStart`, `padEnd` and `repeat` (e04c140)
- Add `truncateStart` and `truncateEnd` (e04c140)
- Add `remove` (e04c140)
- Add `retain` (e04c140)
- Add `replaceEach` (e04c140)
- Change `retain` to keep substring matches of a string pattern instead of treating it as a character set (e04c140)
- Change `replaceEach` to insert replacements literally, without `$` patterns (e04c140)
- Add `unaccent` (d373617)
- Add `splitWords` (d373617)
- Add `toCamelCase`, `toPascalCase`, `toKebabCase` and `toSnakeCase` (d373617)
- Add `toTitleCase` and `toDelimitedCase` (d373617)
- Add `toSlug` (d373617)
- Change the names of primitive-kit's `toCustomCase` and `slug` to `toDelimitedCase` and `toSlug` (d373617)
- Change the `unaccent` default of every converter but `toSlug` to off, as in `splitWords`, `toSlug` keeping it on (d373617)
- Remove `ignoreCaps`: case changes always split words, `toSlug` included (d373617)
- Add `@throws` tags documenting thrown errors (74891a1)
- Fix `plain` object inference, and constrain explicit type assertions to compatible partial objects (dd1194e)
- Change `plain` to return empty plain objects for primitive and nullish inputs (dd1194e)
- Remove! `timestamp` from the `BUILD` export (89c1afb)

## 0.5.1

### Patch Changes

- Fix `after()` leaving its promise pending instead of rejecting it when a delayed callback throws synchronously (2402b0a)
- Fix protocol declarations to preserve `DefineProtocol` references (6bfcbbb)
- Add the `isPromise()` and `isPromiseLike()` guards (579de61)
- Add `isNaN` to the root exports (579de61)
- Fix `once()` being marked as called on failure (6b078f9)
- Add all utility-related types to the index exports (001fbc0)
- Fix the `mapped()`, `mappedKeys()` and `mappedValues()` types to describe record results for arrays and omit symbols (48208a7)
- Change `isNaN()`, `isFinite()` and `isInteger()` to type guards (579de61)

## 0.5.0

### Minor Changes

- Add `cachedAsync()`, with shared pending promises, synchronous fulfilled returns and lazy, synchronous cache inspection (6c678f7)
- Add custom key resolvers to `cached()`, with `keyFor(...args)` resolving keys from outside (1b51350)
- Add the `composer` module, fluently extending objects (f0129de)
- Add custom key resolvers to `memoized()`, with `keyFor(...args)` resolving keys from outside (1bb260a)
- Change `cached()` to hold object and function keys in a weak map (653bb91)

### Patch Changes

- Fix `proto()` not being null-safe (05e5e35)
- Add `Whitespace`, `EmptyString` and other type utilities around emptiness (9d979e9)
- Add the `ownKeys()`, `ownNames()` and `ownSymbols()` object helpers (0519e9c)
- Change the types of `empty()` to be more precise (9d979e9)
- Change the types of `filled()` to be more precise (54d0f29)
- Change the forwarding methods to move to a dedicated module (10698d3)

## 0.4.0

### Minor Changes

- Add support for the `[callable]` protocol to every callback-taking helper (336aa9c)
- Add the `object` module, with utility functions around property access, assignment and general object manipulation (3739bed)
- Add the `isArray`, `isString`, `isNumber`, `isBigInt`, `isBoolean`, `isUndefined`, `isNull`, `isNullish` and non-null `isObject` type guards (42c4f98)

### Patch Changes

- Add callable-related types, and change type signatures to be more precise (b50a76f)
- Add module entrypoints grouping categories of helpers (23a9061)
- Add meta-helpers to `throttled()` functions (97c7128)
- Add support for a method name to `isCallable()` (5d0f275)
- Add `voided()`, wrapping a function to void its return type (ae190e4)
- Add meta-methods to `debounce()`'d functions, cancelling, flushing and immediately invoking them (6796b05)
- Change! call signatures to a standard generic order, accepting readonly arrays for all argument lists (352319f)
- Add the `math` module (23a9061)
- Add `With*` utility types, modifying function signatures (cdb7ee9)
- Change! function generics to a single callee instead of spread arguments, result and `this` types (742628a)
- Add `isFunction()`, a sibling of `isCallable()` that ignores the callable protocol (b37a662)

## 0.3.0

### Minor Changes

- Add configurable start timestamps, performance-clock selection, and pause, resume, stop and restart timelines to `stopwatch()` (36b8184)

### Patch Changes

- Add `resolveCallable()`, returning a normal function from a function or callable object (8948e90)
- Change! the package's `BUILD` constant timestamp to a `Date` (aa2d4cc)
- Change `frozen()` to freeze non-plain objects as well (ae32b91)
- Change! `call()` and `apply()` to be stricter with the type of `this` (fb08896)
- Fix the `value()` call signature to reconcile unions and return all possible types (eaa4ae1)
- Fix the `measureAsync()` result type to the awaited type (148afcd)
- Add the `ReadonlyFunction` and `Signature` utility types (ae32b91)
- Add `[callable]` support to `memoized()` (fa0692b)
- Add `StateError`, and throw more specific errors (0aba00b)
- Change the types of `resolveCallable()` to be more precise, and add related utility types (27fbb31)
- Fix `readonly()` breaking some `Proxy` invariants (57da485)

## 0.2.5

### Patch Changes

- Add `plain()`, returning a new empty null-prototype object (070d560)
- Add `[callable]` support to `measure()` and `measureAsync()` (e350094)
- Add `frozen()`, returning a shallow, frozen copy of the object on a null-prototype object (070d560)

## 0.2.4

### Patch Changes

- Add a `@auaust/toolkit/types` entrypoint for global utility types only (e24cd7e)
- Add `If*` variants of the `Is*` type checks, taking quick fallbacks (c3e993b)
- Fix the types of method forwarders (f6d6fcd)
- Add the `NullaryMethodName` utility type (14aa014)
- Add `call()` and `apply()`, calling objects that implement `Callable` (8482a92)
- Add `isCallable()`, returning true for functions and `Callable` objects (f944172)
- Add the `Callable` protocol (8482a92)
- Add the `IsNumericString`, `StringToNumber`, `ToArrayKey` and `ToRecordKey` utility types (23c4fd4)
- Change! the key of global protocol symbols to `Protocol.${name}` (0f7e8a6)
- Add `memberValue()`, the equivalent of `value()` for properties and methods (613317a)
- Add `callMethod()` and `applyMethod()`, calling methods with the correct `this` while supporting the `Callable` protocol (f90278f)
- Add the `MethodName`, `MethodParameters` and `MethodReturnType` utility types (e24cd7e)
- Add `Callable` support to `value()` (91e4024)

## 0.2.3

### Patch Changes

- Add built-in protocols to the registry, so `implementsProtocol()` also works with native symbols (0c3e94b)

## 0.2.2

### Patch Changes

- Add an extensible protocol registry (e7539f0)
- Add the `Emptiable` protocol, used in `empty()` (d5f441b)
- Add `isContainer()`, guarding values that may hold own properties (407c3fe)
- Add `isPlainObject()`, handling several edge cases (fb12286)
- Change! `stopwatch().lap()` to return the bare duration instead of a lap object (7a9bde6)
- Add the `Configurable` protocol and its `count()` helper, used in `empty()` (12bb34b)
- Change the build from `tsup` to `tsdown` (a3dcc03)
- Remove unused dependencies from the package (1f84895)
- Change `debounce()` to return whether the call cancelled a pending execution (ab5ffc0)
- Add every helper as a direct entrypoint (a3dcc03)
- Add a `BUILD` object exposing package metadata (7988d3b)
- Add `isSymbol()` and `isRegisteredSymbol()`, guarding symbols (d99eb24)
- Change `throttle()` to return whether the call was throttled (0a88899)
- Add `IsLiteral`, removing `type-fest` from the dev dependencies (fee4807)

## 0.2.1

### Patch Changes

- Add key-only and value-only variants of `mapped()` and `transform()` (ef46140)
- Add aliasing support to `forward()` and its related APIs (116b12e)
- Add `isPropertyKey()` (49774f2)
- Remove the `@auaust/primitive-kit` dependency, its features replaced by native JavaScript or implemented in `@auaust/toolkit` (ff69670)
- Add `stopwatch()`, a sibling of `measure()` (70a2ecd)
- Add `readonly()`, exposing objects that must not be edited from outside (6b90c52)

## 0.2.0

### Minor Changes

- Add several frequently used types to the exports (542779c)

### Patch Changes

- Change the callbacks of `mapped()` to receive the value and those of `transform()` to receive the key (98f45ef)
- Add `on()` (8483a58)
- Add `methodForwarder()`, the method equivalent of `propertyForwarder()` (32c2245)
- Change the `@auaust/primitive-kit` dependency to its latest version (eaa6d64)
- Add `propertyForwarders()`, mapping `propertyForwarder()` (0eb85a7)
- Add `propertyForwarder()`, creating a proxy property descriptor (9531f13)
- Add `forward()`, combining the features of `forwardCalls()` and `forwardProperties()` in a more readable interface (60c322c)
- Add `methodForwarders()`, the array version of `methodForwarder()` (f86446c)

## 0.1.0

### Minor Changes

- Add various features and improvements (34dc58d)

## 0.0.9

### Patch Changes

- Change! `match()` to expect the target value first, also supporting fully thunk-based logic without a target (f3c39fa)

## 0.0.8

### Patch Changes

- Add `match()`, mimicking PHP's `match`: it traverses map-likes and returns the value of the first matched case (fc4d542)

## 0.0.7

### Patch Changes

- Change the type of the function `comparator()` returns to support functional operators (a0a1942)

## 0.0.6

### Patch Changes

- Add `measure()` and `measureAsync()`, measuring the execution time of a callback or the time it took to resolve (a4981e3)

## 0.0.5

### Patch Changes

- Add `compare()`, with basic and custom operators (58c1798)
- Change the types of `mapped()` to be more precise (0b55329)
- Add disabling default operators to `compare()` and `comparator()`, reflected in their types (343489c)

## 0.0.4

### Patch Changes

- Change `spy()` to handle missing callbacks gracefully (c579ca6)

## 0.0.3

### Patch Changes

- Change all helpers to forward `this` bindings (0b6930a)
- Change! `spy()` to receive separate listeners for before and after hooks (9e1ec2b)
- Change functional parameters to use `fn`, `closure` or `callback` deterministically (c10c7f9)

## 0.0.2

### Patch Changes

- Change MD5 to an embedded algorithm instead of a `crypto-js` dependency (5701c10)

## 0.0.1

### Patch Changes

- Add the initial feature set with various helpers and 97% test coverage (a5c7ac5)
