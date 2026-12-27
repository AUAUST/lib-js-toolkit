---
paths:
  - src/**
---

# Project map: src

```
src/  modules < extensions  The library's published code.  (global roles: errors types *.d.ts *.config.ts .config/*.ts tsconfig.json tsconfig.*.json constants.ts symbols.ts)
├─ extensions/  #extensions/…  What lets consumers keep to toolkit's canonical patterns, one domain per tool.
│  ├─ eslint*  Toolkit's ESLint plugin: the rules holding code to toolkit's helpers, the packs grouping them and their types.
│  └─ relations  Relations between helpers and the natives they cover.
└─ modules/  #modules/…  [domains]  One module per kind of value, each a package entry, and the internals they share.
   ├─ array*  Helpers over arrays.
   ├─ assert*  Assertions throwing when a guard fails.
   ├─ async*  Helpers over promises and asynchronous values.
   ├─ boolean*  Helpers over booleans.
   ├─ composer*  Compose objects from values, getters, methods, properties and forwarded members.
   ├─ ensure*  Helpers returning a value once a guard passes, throwing otherwise.
   ├─ error*  Helpers over errors and thrown values.
   ├─ function*  Helpers over functions and callables.
   ├─ general*  Type-agnostic helpers, exposed flat at the root.
   ├─ guard*[collects: guards]  Every type predicate of the toolkit, exposed flat and as a namespace.
   ├─ internal  Argument checks, resolvers and messages several modules share, exported by no package entry.
   ├─ iterable*  Helpers over iterables.
   ├─ maplike*  Helpers over maps and map-like collections.
   ├─ math*  Math helpers and native Math statics.
   ├─ merger*  Merge objects recursively, lazily or with a custom rule.
   ├─ number*  Helpers over numbers.
   ├─ object*  Object helpers and native Object statics.
   ├─ parse*[collects: utils]  Parsers converting unknown input to a type.
   ├─ predicate*  Factories building predicates from arguments.
   ├─ protocol*  Protocol symbols, their types and detection.
   ├─ random*  Secure numeric randomness and an explicit insecure generator.
   ├─ setlike*  Helpers over sets and set-like collections.
   ├─ string*  Helpers over strings.
   ├─ time*  Helpers measuring and reading time.
   └─ when*  Conditionals resolving a branch by a condition or a guard.
```
