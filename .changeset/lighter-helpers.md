---
"@auaust/toolkit": patch
---

- Change helpers taking a callback or a member name, as `filter`, `find`, `map` and `value`, to weigh about 20 to 45% less when bundled alone, and `trim`, `trimStart` and `trimEnd` about half
- Change the error of helpers given the name of a method an item lacks, as `map(items, "missing")`, to name that method
