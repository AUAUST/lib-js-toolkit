---
"@auaust/toolkit": patch
---

- Fix `ObjectEntry<object>` resolving to `never`: an object with no known keys now gives `[string, unknown]` entries, so `entries` on an `object` is typed
- Change the keyer overload of `flatten` to accept any `object` target
- Add an optional `Method` parameter to `MethodName`, keeping only the names of methods fitting that callee shape
- Change `every` from `@auaust/toolkit/iterable` to return a plain `boolean` over a one-shot iterator, a type predicate no longer narrowing a source the call consumes
