import { join } from "node:path";

import ts from "typescript";

import type { LoadedConfig } from "@auaust/engrenage/extensions";

import type { Parameters } from "#tooling/relations/types";

function readSignature(
  checker: ts.TypeChecker,
  { parameters }: ts.Signature,
): Parameters {
  const declarations = parameters.map(({ valueDeclaration }) => {
    return valueDeclaration !== undefined && ts.isParameter(valueDeclaration)
      ? valueDeclaration
      : undefined;
  });

  const required = declarations.findIndex((declaration) => {
    return (
      declaration !== undefined &&
      (declaration.dotDotDotToken !== undefined ||
        checker.isOptionalParameter(declaration))
    );
  });

  const hasRest = declarations.at(-1)?.dotDotDotToken !== undefined;

  return {
    minimum: required === -1 ? parameters.length : required,
    maximum: hasRest ? null : parameters.length,
  };
}

/**
 * Creates a function reading how many arguments the calls of an export of one of
 * `files` take, over all its signatures, `undefined` when its type has none.
 */
export function createParameterReader(
  config: LoadedConfig,
  files: readonly string[],
): (file: string, name: string) => Parameters | undefined {
  const directory = config.context.root;

  const program = ts.createProgram(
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

  const checker = program.getTypeChecker();

  return (file, name) => {
    const source = program.getSourceFile(join(directory, file));
    const module = source && checker.getSymbolAtLocation(source);
    const symbol = module && checker.tryGetMemberInModuleExports(name, module);

    const signatures = symbol
      ? checker.getTypeOfSymbol(symbol).getCallSignatures()
      : [];

    const read = signatures.map((signature) => {
      return readSignature(checker, signature);
    });

    if (read.length === 0) {
      return;
    }

    const maximums = read.map(({ maximum }) => {
      return maximum ?? Infinity;
    });

    const maximum = Math.max(...maximums);

    return {
      minimum: Math.min(...read.map(({ minimum }) => minimum)),
      maximum: Number.isFinite(maximum) ? maximum : null,
    };
  };
}
