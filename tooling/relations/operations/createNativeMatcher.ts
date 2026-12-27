import { dirname, join } from "node:path";

import ts from "typescript";

import { apiSourceLibrary } from "@auaust/engrenage/baseline/constants";

/**
 * Creates a predicate telling whether a dotted global path, such as
 * `Array.prototype.map`, whatever arguments follow it, names a native of the
 * language or of the standard APIs engrenage builds its baseline from.
 */
export function createNativeMatcher(): (path: string) => boolean {
  const libraries = ["lib.esnext.d.ts", apiSourceLibrary];
  const directory = dirname(ts.getDefaultLibFilePath({}));

  const program = ts.createProgram(
    libraries.map((library) => join(directory, library)),
    { lib: libraries, types: [] },
  );

  const checker = program.getTypeChecker();

  return (path) => {
    const [name = "", ...members] = path.replace(/\(.*$/u, "").split(".");

    let symbol = checker.resolveName(
      name,
      undefined,
      ts.SymbolFlags.Value,
      false,
    );

    for (const member of members) {
      symbol &&= checker.getTypeOfSymbol(symbol).getProperty(member);
    }

    return symbol != null;
  };
}
