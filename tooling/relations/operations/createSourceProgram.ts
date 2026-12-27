import { join } from "node:path";

import ts from "typescript";

import type { LoadedConfig } from "@auaust/engrenage/extensions";

/**
 * Creates the program telling the types `files` declare.
 */
export function createSourceProgram(
  config: LoadedConfig,
  files: readonly string[],
): ts.Program {
  const directory = config.context.root;

  return ts.createProgram(
    files.map((file) => join(directory, file)),
    {
      allowImportingTsExtensions: true,
      lib: ["lib.esnext.d.ts", "lib.webworker.d.ts"],
      module: ts.ModuleKind.Preserve,
      noEmit: true,
      strict: true,
      types: [],
    },
  );
}
