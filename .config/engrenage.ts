import { define, defineConfig } from "@auaust/engrenage/config";
import {
  constants,
  entry,
  errors,
  index,
  operations,
  role,
  services,
  testdoubles,
  testfixtures,
  testhelpers,
  types,
  utils,
} from "@auaust/engrenage/roles";

import { createBarrelsExtension } from "#tooling/barrels";
import { createRelationsExtension } from "#tooling/relations";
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

const plugins = role({
  name: "plugins",
  purpose: "Plugins for consumers' tools, each the default export of its domain's entry.",
  exports: "named-match",
  effects: { evaluation: "confined", invocation: "effectful" },
  public: false,
});

const rules = role({
  name: "rules",
  purpose: "Lint rules written by hand, one per module.",
  exports: "named-match",
  effects: { evaluation: "confined", invocation: "effectful" },
  public: false,
});

export default defineConfig({
  preset: "library",
  visibility: "private",
  extensions: [createBarrelsExtension(), createRelationsExtension()],
  agents: {
    preferred: ["claude"],
    attribution: false,
  },
  github: {
    repositories: {
      engrenage: {
        repository: "AUAUST/lib-js-engrenage",
        visibility: "public",
      },
      metalbrain: {
        repository: "AUAUST/lib-js-metalbrain",
        visibility: "public",
      },
      toolkit: {
        repository: "AUAUST/lib-js-toolkit",
        visibility: "public",
      },
    },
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
  generators: {
    relations: {
      command: "pnpm engrenage sync relations",
      inputs: ["src/**/*.ts", "tooling/**/*.ts"],
      outputs: ["src/extensions/relations/constants.ts"],
    },
  },
  environments: {
    src: {
      execution: {
        syntax: "2026-11",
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
      services({
        exports: {
          values: "named-match",
          types: "named",
        },
        public: true,
        collected: true,
      }),
      types({
        public: true,
        collected: true,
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
      plugins,
      rules,
    ],
    structure: {
      layers: ["modules", "extensions"],
      namespaces: {
        modules: {
          domains: {
            "*": { public: true },
            "internal": { public: false },
          },
        },
      },
    },
  },
  tests: {
    roles: [testhelpers(), testfixtures(), testdoubles()],
    mirror: true,
    structure: {
      purpose: "Tests of the library's public behavior.",
    },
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
