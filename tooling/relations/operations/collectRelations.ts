import type { LoadedConfig } from "@auaust/engrenage/extensions";

import { isString } from "#modules/string/guards/isString.ts";
import { createExportLocator } from "#tooling/relations/operations/createExportLocator.ts";
import { createNativeChecker } from "#tooling/relations/operations/createNativeChecker.ts";
import { createSignatureReader } from "#tooling/relations/operations/createSignatureReader.ts";
import { listNativeTags } from "#tooling/relations/utils/listNativeTags.ts";
import type { Relation } from "#tooling/relations/types";

/**
 * Lists the relations the `@native` tags of the source declare, failing on a tag
 * it cannot hold or on what no module entry exports or nothing can call.
 */
export async function collectRelations(
  config: LoadedConfig,
): Promise<readonly Relation[]> {
  const { filesystem } = config.context;

  const declarations = await config.resolve("declarations");

  const locateExport = await createExportLocator(config);

  const checkNative = createNativeChecker();

  const files = await filesystem.glob("src/**/*.ts");

  const readSignatures = createSignatureReader(config, files);

  const relations = await Promise.all(
    files.map(async (file) => {
      const tagged = listNativeTags((await filesystem.read(file)) ?? "");

      if (tagged.length === 0) {
        return [];
      }

      const exports = await declarations.of(file);

      const exportedTags = new Set(
        exports.flatMap(({ tags }) => tags.map(({ value }) => value)),
      );

      const unexported = tagged.find((body) => !exportedTags.has(body));

      if (unexported !== undefined) {
        throw new Error(
          `${file} declares \`@native ${unexported}\` on a function it does not export`,
        );
      }

      return exports.flatMap((exported) => {
        return exported.tags.flatMap((tag) => {
          if (tag.name !== "native" || !isString(tag.value)) {
            return [];
          }

          const [relation = "", ...words] = tag.value.split(" ");
          const native = words.join(" ");
          const declaration = `${file} declares \`@native ${tag.value}\` on ${exported.name}`;

          const refusal = checkNative(native);

          if (refusal !== undefined) {
            throw new Error(`${declaration}, but ${refusal}`);
          }

          const module = locateExport(file);

          if (module === undefined) {
            throw new Error(`${declaration}, which no module entry exports`);
          }

          const signatures = readSignatures(file, exported.name);

          if (signatures.length === 0) {
            throw new Error(`${declaration}, whose type has no call signature`);
          }

          return {
            native,
            relation,
            helper: exported.name,
            module: module.name,
            signatures,
          };
        });
      });
    }),
  );

  return relations.flat();
}
