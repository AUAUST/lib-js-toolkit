import { defineExtension } from "@auaust/engrenage/extensions";

/**
 * Creates the extension contributing the sync target that generates the map of
 * the relations `@native` tags declare.
 */
export function createRelationsExtension() {
  return defineExtension({
    name: "toolkit/relations",
    contributes: {
      "sync.targets": [
        {
          name: "relations",
          stage: "write",
          load() {
            return import("#tooling/relations/operations/syncRelations.ts");
          },
        },
      ],
    },
  });
}
