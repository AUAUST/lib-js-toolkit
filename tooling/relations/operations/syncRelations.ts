import type { LoadedConfig } from "@auaust/engrenage/extensions";

import { collectRelations } from "#tooling/relations/operations/collectRelations.ts";
import { renderRelations } from "#tooling/relations/utils/renderRelations.ts";

/**
 * Stages the module mapping each native to the helpers covering it.
 */
export async function syncRelations(config: LoadedConfig): Promise<void> {
  const relations = await collectRelations(config);

  const { name } = await config.resolve("packageJson");

  if (name == null) {
    throw new Error("The package needs a name for its entries' specifiers");
  }

  await config.context.filesystem.write(
    "src/extensions/relations/constants.ts",
    renderRelations(relations, name),
  );
}
