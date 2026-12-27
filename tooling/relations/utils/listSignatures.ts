import ts from "typescript";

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
 * Lists the distinct ways to call what has the type `type`, none when it
 * has no call signature.
 */
export function listSignatures(
  checker: ts.TypeChecker,
  type: ts.Type,
): readonly Signature[] {
  return deduplicateBy(
    type
      .getCallSignatures()
      .map((signature) => readSignature(checker, signature)),
    (signature) => JSON.stringify(signature),
  );
}
