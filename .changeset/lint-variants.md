---
"@auaust/toolkit": patch
---

- Fix the lint rules of `@auaust/toolkit/eslint` suggesting a helper that behaves differently for calls it does not take, as `remove(text, pattern, "_")` for `text.replaceAll(pattern, "_")` or `unaccent(text, "NFC")` for `text.normalize("NFC")`
