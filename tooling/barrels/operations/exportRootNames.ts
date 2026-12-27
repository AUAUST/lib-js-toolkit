import type {
  BarrelExport,
  LoadedConfig,
  StructureNode,
} from "@auaust/engrenage/extensions";

import { listModules } from "#tooling/barrels/operations/listModules.ts";
import { listModuleUtils } from "#tooling/barrels/operations/listModuleUtils.ts";
import { readJsdocTags } from "#tooling/barrels/operations/readJsdocTags.ts";
import { lowerFirst } from "#tooling/barrels/utils/lowerFirst.ts";
import { parseShorthands } from "#tooling/barrels/utils/parseShorthands.ts";
import { splitPrefix } from "#tooling/barrels/utils/splitPrefix.ts";

async function listModuleRootExports(
  config: LoadedConfig,
  module: StructureNode,
): Promise<BarrelExport[]> {
  const helpers = await listModuleUtils(config, module, "");

  const exported = await Promise.all(
    helpers.map(async ({ file, binding }) => {
      const split = splitPrefix(binding, ["to", "assert", "ensure", "when"]);

      const converter = (
        split?.prefix === "to" && lowerFirst(split.type) === module.name
      );

      const variant = split?.prefix === module.name;

      const tags = await readJsdocTags(config, file, binding);

      const root = tags.has("root");

      if (!converter && !variant && !root) {
        return [];
      }

      return [
        { file, binding },
        ...parseShorthands(tags, file, binding).map((name) => {
          return {
            file,
            binding,
            name,
          };
        }),
      ];
    }),
  );

  return exported.flat();
}

/**
 * Adds to the root `domains` block each converter, each `assert<Type>`,
 * `ensure<Type>` and `when<Type>`, and each helper tagged `@root`, under their
 * own names and their shorthands; leaves out the domains of `extensions`, which
 * importing a helper must not load.
 */
export async function exportRootNames(
  node: StructureNode,
  exports: readonly BarrelExport[],
  config: LoadedConfig,
): Promise<readonly BarrelExport[]> {
  const { src } = await config.resolve("structure");

  if (node.path !== src?.root.path || node.name !== src.root.name) {
    return exports;
  }

  const modules = await listModules(config);

  const added = await Promise.all(
    modules.map(async (module) => {
      return listModuleRootExports(config, module);
    }),
  );

  // @debt the exclusion belongs in the domain's own configuration, which engrenage has no option for yet (AUAUST/lib-js-engrenage#497)
  const extensions = src.root.children.find(({ name }) => {
    return name === "extensions";
  });

  const reexported = exports.filter(({ file }) => {
    return extensions === undefined || !file.startsWith(`${extensions.path}/`);
  });

  return [...reexported, ...added.flat()];
}
