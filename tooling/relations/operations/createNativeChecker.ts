import { dirname, join } from "node:path";

import ts from "typescript";

import { apiSourceLibrary } from "@auaust/engrenage/baseline/constants";

import { findInterfaceGlobal, parseNative } from "#extensions/relations";
import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import { readNativeType } from "#tooling/relations/utils/readNativeType.ts";

/**
 * Creates a function telling why a tag cannot name a native, `undefined` when
 * it can: the path, such as `Array.prototype.map`, leads to nothing in the
 * language or the standard APIs engrenage builds its baseline from, or is a
 * method also declared by an interface instances of its global fit, which
 * `findInterfaceGlobal` does not rule on.
 */
export function createNativeChecker(): (native: string) => string | undefined {
  const directory = dirname(ts.getDefaultLibFilePath({}));
  const libraries = ["lib.esnext.d.ts", apiSourceLibrary];
  const files = libraries.map((library) => join(directory, library));

  const program = ts.createProgram(files, { lib: libraries, types: [] });
  const checker = program.getTypeChecker();

  const interfaces = files.flatMap((file) => {
    const source = program.getSourceFile(file);

    return source
      ? checker.getSymbolsInScope(source, ts.SymbolFlags.Interface)
      : [];
  });

  function listUnruled(global: string, method: string): readonly string[] {
    const instance = readNativeType(checker, global, ["prototype"]);

    const unruled = interfaces.filter((symbol) => {
      return (
        symbol.name !== global &&
        findInterfaceGlobal(symbol.name) === undefined &&
        symbol.members?.has(ts.escapeLeadingUnderscores(method)) === true &&
        instance !== undefined &&
        checker.isTypeAssignableTo(
          instance,
          checker.getDeclaredTypeOfSymbol(symbol),
        )
      );
    });

    return [...new Set(unruled.map(({ name }) => name))];
  }

  return (native) => {
    const { global, members, isMethod } = parseNative(native);

    if (readNativeType(checker, global, members) === undefined) {
      return `no native is named ${native}`;
    }

    const unruled = isMethod ? listUnruled(global, members[1] ?? "") : [];

    return isNonEmptyArray(unruled)
      ? `\`findInterfaceGlobal\` rules on no ${unruled.join(", ")}, which may stand for ${global}`
      : undefined;
  };
}
