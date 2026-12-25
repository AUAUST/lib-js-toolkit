---
"@auaust/toolkit": patch
---

- Fix `clone`, `pick`, `omit`, `pull` and `flatten` turning an own `__proto__` key into the prototype of their result
- Fix `iterable.range` accumulating rounding errors, and never ending past the safe integers
- Fix `maplike.insert` and `setlike.insert` failing to name a taken key or value that does not convert to a string
- Fix `transformValues` copying inherited keys onto its target
- Change `object.insert`, `maplike.insert` and `setlike.insert` to throw a `StateError`, still a `TypeError`, for a taken key or value
- Change `has` and `hasValue` to accept primitive targets instead of throwing
- Change `array.join` and `array.flatJoin` to throw a `TypeError` for a separator that is not a string
- Change `retain`, `pullBy`, `collapse`, `shuffle`, `sortBy`, `deduplicate` and `deduplicateBy` of `array` to throw a `TypeError` for a value that is not an array
- Change `mapValues` to reject a `null` transformer
- Fix the type `IsUnknown` accepting `any`
- Fix the types `IsLiteral` and `ExtractLiteral` ignoring boolean and bigint literals
- Fix the type `StringToNumber` giving `number` for non-canonical numeric strings, such as `"01"`
- Fix the type `MinLengthTuple` recursing endlessly for a negative length
