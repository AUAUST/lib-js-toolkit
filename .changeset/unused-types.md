---
"@auaust/toolkit": minor
---

- Remove! the types `IfAny`, `IfNever` and `IfUnknown`
  Migrate: use `IsAny`, `IsNever` and `IsUnknown`, passing the tested type as third argument where it was omitted.
- Remove! the type `ResolvedCallable`
  Migrate: use `CallSignature`.
- Remove! the types `ExtractLiteral`, `FlatEntries`, `Is`, `IsNumericString`, `MaybeArrayElement`, `MaybeFn`, `NullaryFn`, `ReadonlyFunction`, `ReadonlyRecord`, `ValueOrMaybeAsyncFn`, `WithParameters`, `WithReturnType` and `WithThisParameter`
- Remove! the types `CamelCasedWords`, `CapitalizedWords`, `LowercaseWords`, `CapitalizedJoinedWords` and `LowercaseJoinedWords` of `string`
