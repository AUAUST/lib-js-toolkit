import { matchesGlob } from "node:path";

import type { LoadedConfig, StructureNode } from "@auaust/engrenage/extensions";

import { values } from "#modules/object/utils/values.ts";
import { listModules } from "#tooling/barrels";

/**
 * Creates a function finding the module whose entry exports what a file declares,
 * `undefined` when none does.
 */
export async function createExportLocator(
  config: LoadedConfig,
): Promise<(file: string) => StructureNode | undefined> {
  const { src } = await config.resolve("structure");

  const modules = await listModules(config);

  const collected = values(src?.roles ?? {}).filter(({ contract }) => {
    return contract.public && contract.collected && contract.subpath !== true;
  });

  return (file) => {
    const isCollected = collected.some(({ files, ignores }) => {
      return (
        files.some((glob) => matchesGlob(file, glob)) &&
        !ignores.some((glob) => matchesGlob(file, glob))
      );
    });

    return isCollected
      ? modules.find(({ path }) => file.startsWith(`${path}/`))
      : undefined;
  };
}
