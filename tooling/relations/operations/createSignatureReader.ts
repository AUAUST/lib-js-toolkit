import { join } from "node:path";

import ts from "typescript";

import type { LoadedConfig } from "@auaust/engrenage/extensions";

import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import { deduplicateBy } from "#modules/array/utils/deduplicateBy.ts";
import { fromEntries } from "#modules/object/utils/fromEntries.ts";
import type { Signature } from "#extensions/relations/types";

function findDeclaration({
  valueDeclaration,
}: ts.Symbol): ts.ParameterDeclaration | undefined {
  return valueDeclaration !== undefined && ts.isParameter(valueDeclaration)
    ? valueDeclaration
    : undefined;
}

function readMaximum({ parameters }: ts.Signature): number | null {
  const last = parameters.at(-1);

  return last && findDeclaration(last)?.dotDotDotToken !== undefined
    ? null
    : parameters.length;
}

/**
 * Reads how many arguments a helper passes to the callback `parameter` takes,
 * the most when it types several, `undefined` when it takes none.
 */
function readPassed(
  checker: ts.TypeChecker,
  parameter: ts.Symbol,
): number | null | undefined {
  const type = checker.getTypeOfSymbol(parameter);

  const maximums = (type.isUnion() ? type.types : [type])
    .flatMap((member) => member.getCallSignatures())
    .map(readMaximum);

  if (!isNonEmptyArray(maximums)) {
    return;
  }

  const bounded = maximums.filter((maximum) => maximum !== null);

  return bounded.length < maximums.length ? null : Math.max(...bounded);
}

function readSignature(
  checker: ts.TypeChecker,
  signature: ts.Signature,
): Signature {
  const { parameters } = signature;

  const required = parameters.findIndex((parameter) => {
    const declaration = findDeclaration(parameter);

    return (
      declaration !== undefined &&
      (declaration.dotDotDotToken !== undefined ||
        checker.isOptionalParameter(declaration))
    );
  });

  const callbacks = parameters.flatMap((parameter, position) => {
    const passed = readPassed(checker, parameter);

    return passed === undefined ? [] : [[String(position), passed] as const];
  });

  return {
    minimum: required === -1 ? parameters.length : required,
    maximum: readMaximum(signature),
    callbacks: fromEntries(callbacks),
  };
}

/**
 * Creates a function reading the distinct ways to call an export of one of
 * `files`, none when its type has no call signature.
 */
export function createSignatureReader(
  config: LoadedConfig,
  files: readonly string[],
): (file: string, name: string) => readonly Signature[] {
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

    return deduplicateBy(
      signatures.map((signature) => readSignature(checker, signature)),
      (signature) => JSON.stringify(signature),
    );
  };
}
