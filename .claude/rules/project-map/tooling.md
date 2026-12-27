---
paths:
  - tooling/**
  - "*.config.ts"
  - .*.ts
  - .config/*.ts
---

# Project map: tooling

```
tooling/  Code extending the project's own build and checks.  (global roles: constants.ts *.d.ts *.config.ts .config/*.ts tsconfig.json tsconfig.*.json)
├─ barrels  Barrel export names the structure cannot state: shorthands, parsers, guard variants and root names.
├─ relations  Relations between helpers and the natives they cover, read from `@native` tags into one map.
└─ tags  Doc tags toolkit's source declares.
```
