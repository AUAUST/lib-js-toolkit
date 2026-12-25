---
"@auaust/toolkit": minor
---

- Add a property name as the mapper of `array.flatMap` and `iterable.flatMap`, flattening that member of each item
- Change! the callbacks given to `map`, `filter`, `flatMap`, `forEach`, `some`, `every`, `find`, `findIndex`, `findLast` and `findLastIndex` of `array` to receive the item and its index alone, no longer the array
- Change! `object.map`, `object.mapKeys` and `object.mapValues` to visit own enumerable keys, symbols included, whatever mappers they take: inherited and non-enumerable keys are no longer copied, and symbol keys reach the key mapper
- Change! the types of `object.transform` to give numeric keys as strings, as `object.transformKeys` does
