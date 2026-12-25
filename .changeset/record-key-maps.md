---
"@auaust/toolkit": patch
---

- Fix the types of `object.map`, `object.mapKeys`, `object.transform` and `object.transformKeys` for a record of key mappings: a key mapped to `undefined` is left out, a union of mappings gives each of its keys, and a key the record may not hold keeps its name
