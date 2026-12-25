---
paths:
  - "**/*.ts"
  - "**/*.tsx"
  - "**/*.js"
  - "**/*.py"
  - "**/*.liquid"
---

<!-- @reference @auaust/engrenage/metalbrain/rules/structure.md -->

# Project structure

```
top-level namespace  own directories and import rights
└─ namespace         groups domains in layers (layered architecture)
   └─ domain         one concern: `index` surface, plus an `entry` package entry when public
      ├─ role        directory or file with a fixed contract and effect level
      └─ sub-domain  same rules
```

The generated project maps (`.claude/rules/project-map.md`, `project-map/[<workspace>/]<top-level-namespace>.md`) carry what lint enforces on structure; never restate it. A namespace builds on the layers below it and the foundations, never on one above. These concepts, which no code enforces, also place code:

- **Foundations.** Primitives every namespace builds on; they build on no namespace.
- **Support.** `utils`, `types` and constants: generic pure or confined logic deduplicating code, owning no business logic; usable at any level.
- **Binding.** The effectful glue injecting one domain into another: `extension.ts`, ports typing what fills a slot; never support, however small.
- **Ambient declarations** (`*.d.ts`). Never support.

Place:

- **Code** in the domain owning its concern, in the role whose contract fits it; a concern several domains share in its own domain, in the lowest layer holding all it needs.
- **Order between sub-domains** in a namespace with layers inserted above them; a domain never orders its children.
- **A concern with two engines, or whose intent a consumer needs without one,** in a contract domain whose `ports/` state intents and conventions, never one engine's options; tool domains implement them in `adapters/`, the composing layer injects them.
- **A generated module** where a handwritten one would go, with a header naming its generator; **a `bin` command's logic** in the domain owning it, the command staying thin.
- **A structure change** in its one-line `purpose`, the config, and the `.namespace.json` and `.domain.json` beside the directories; weigh it by all the code it will place.
- **A test of public behavior** through its public specifier; `.src` only to reach internals.

<!-- @end -->
