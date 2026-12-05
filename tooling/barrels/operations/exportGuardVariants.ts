import type {
  BarrelExport,
  LoadedConfig,
  StructureNode,
} from "@auaust/engrenage/extensions";

import { findModule } from "#tooling/barrels/operations/findModule.ts";
import { isOwnUtilsExport } from "#tooling/barrels/utils/isOwnUtilsExport.ts";
import { splitPrefix } from "#tooling/barrels/utils/splitPrefix.ts";

/**
 * Renames each `utils/assert<Type>.ts`, `utils/ensure<Type>.ts` and
 * `utils/when<Type>.ts` to `is<Type>` in the `assert`, `ensure` and
 * `when` entries.
 */
export async function exportGuardVariants(
  node: StructureNode,
  exports: readonly BarrelExport[],
  config: LoadedConfig,
): Promise<readonly BarrelExport[]> {
  const module = await findModule(config, node);

  if (
    module == null ||
    (module.name !== "assert" &&
      module.name !== "ensure" &&
      module.name !== "when")
  ) {
    return exports;
  }

  return exports.map((exported) => {
    if (exported.name != null || !isOwnUtilsExport(exported, module)) {
      return exported;
    }

    const { file, binding } = exported;
    const split = splitPrefix(binding, [module.name]);

    return split == null
      ? exported
      : {
          file,
          binding,
          name: `is${split.type}`,
        };
  });
}
