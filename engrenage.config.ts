import { define, defineConfig } from "@auaust/engrenage/config";
import {
  constants,
  entry,
  errors,
  fixtures,
  index,
  operations,
  role,
  testutils,
  types,
  utils,
} from "@auaust/engrenage/roles";

import { createBarrelsExtension } from "#tooling/barrels";
import { native, relates, root, shorthand } from "#tooling/tags";

const guards = role({
  name: "guards",
  purpose: "Type predicates over a candidate, exported by the module and the guard entry.",
  exports: {
    values: "named-match",
    types: "named",
  },
  effects: "confined",
  public: true,
  collected: true,
});

const symbols = role({
  name: "symbols",
  purpose: "Symbols a module defines, re-exported by its entry.",
  file: ["symbols.ts"],
  effects: "pure",
  public: true,
  collected: true,
});

const internals = role({
  name: "internals",
  purpose: "Helpers shared inside a module, never re-exported.",
  exports: "named-match",
  effects: { evaluation: "confined", invocation: "effectful" },
  public: false,
});

export default defineConfig({
  preset: "library",
  visibility: "private",
  extensions: [createBarrelsExtension()],
  agents: {
    preferred: ["claude"],
    attribution: false,
  },
  define: {
    values({ packageJson: { name, version, license } }) {
      return {
        __NAME__: define(name, {
          exact: true,
        }),
        __VERSION__: define(version, {
          type: "`${number}.${number}.${number}`",
        }),
        __LICENSE__: license,
      };
    },
  },
  environments: {
    src: {
      execution: {
        syntax: "2026-10",
        apis: ["timers", "performance", "console", "crypto"],
      },
    },
  },
  src: {
    roles: [
      entry(),
      index(),
      constants({
        effects: "confined",
      }),
      utils({
        purpose: "Functions, one per module.",
        effects: { evaluation: "confined", invocation: "effectful" },
        public: true,
        collected: true,
      }),
      types({
        public: true,
        collected: true,
        index: "root",
        subpath: "root",
        reexport: "flat",
      }),
      errors({
        index: true,
        subpath: true,
        reexport: "flat",
      }),
      guards,
      symbols,
      internals,
    ],
    structure: {
      namespaces: {
        modules: {
          children: "domains",
          purpose: "One module per kind of value, each a package entry.",
          domains: {
            "*": { public: true },
          },
        },
      },
    },
  },
  tests: {
    roles: [testutils(), fixtures()],
    mirror: true,
    optOut: ["src/types"],
  },
  tooling: {
    roles: [
      index(),
      utils(),
      operations({
        purpose: "Functions that read the project's files or structure, one per module.",
        effects: { evaluation: "confined", invocation: "observing" },
        public: false,
      }),
    ],
  },
  format: {
    maxCognitiveComplexity: 10,
  },
  docs: {
    tags: {
      append: [shorthand(), root(), native(), relates()],
    },
  },
});
