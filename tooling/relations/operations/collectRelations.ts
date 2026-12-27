import { join } from "node:path";

import type { LoadedConfig } from "@auaust/engrenage/extensions";

import { parseNative } from "#extensions/relations";
import { isString } from "#modules/string/guards/isString.ts";
import { createExportLocator } from "#tooling/relations/operations/createExportLocator.ts";
import { createNativeChecker } from "#tooling/relations/operations/createNativeChecker.ts";
import { createSourceProgram } from "#tooling/relations/operations/createSourceProgram.ts";
import { isConst } from "#tooling/relations/utils/isConst.ts";
import { isRefined } from "#tooling/relations/utils/isRefined.ts";
import { listNativeTags } from "#tooling/relations/utils/listNativeTags.ts";
import { listSignatures } from "#tooling/relations/utils/listSignatures.ts";
import { readExportType } from "#tooling/relations/utils/readExportType.ts";
import { readNativeType } from "#tooling/relations/utils/readNativeType.ts";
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

  const program = createSourceProgram(config, files);
  const checker = program.getTypeChecker();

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

          const type = readExportType(
            program,
            join(config.context.root, file),
            exported.name,
          );

          const { global, members, isMethod } = parseNative(native);
          const covered = readNativeType(checker, global, members);

          const signatures = type
            ? listSignatures(
                checker,
                type,
                covered && { type: covered, leading: isMethod ? 1 : 0 },
              )
            : [];

          if (type === undefined || signatures.length === 0) {
            throw new Error(`${declaration}, whose type has no call signature`);
          }

          return {
            native,
            relation,
            helper: exported.name,
            module: module.name,
            signatures,
            isRefined: (
              covered === undefined || isRefined(checker, type, covered)
            ),
            isConst: covered === undefined || isConst(type, covered),
          };
        });
      });
    }),
  );

  return relations.flat();
}
