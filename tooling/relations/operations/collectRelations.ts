import type { LoadedConfig } from "@auaust/engrenage/extensions";

import { isString } from "#modules/string/guards/isString.ts";
import { listModules } from "#tooling/barrels";
import { createNativeMatcher } from "#tooling/relations/operations/createNativeMatcher.ts";
import type { Relation } from "#tooling/relations/types";

/**
 * Lists the relations the `@native` tags of the modules' exports declare, by
 * native then helper, failing on a tag naming no native.
 */
export async function collectRelations(
  config: LoadedConfig,
): Promise<readonly Relation[]> {
  const { filesystem } = config.context;

  const declarations = await config.resolve("declarations");

  const modules = await listModules(config);

  const isNative = createNativeMatcher();

  const relations = await Promise.all(
    modules.map(async ({ name, path }) => {
      const files = await filesystem.glob(`${path}/**/*.ts`);

      const declared = await Promise.all(
        files.map(async (file) => {
          const exports = await declarations.of(file);

          return exports.flatMap((exported) => {
            return exported.tags.flatMap((tag) => {
              if (tag.name !== "native" || !isString(tag.value)) {
                return [];
              }

              const [relation = "", native = ""] = tag.value.split(" ");

              if (!isNative(native)) {
                throw new Error(
                  `${file} declares \`@native ${tag.value}\` on ${exported.name}, but no native is named ${native}`,
                );
              }

              return {
                native,
                relation,
                helper: exported.name,
                module: name,
              };
            });
          });
        }),
      );

      return declared.flat();
    }),
  );

  return relations.flat();
}
