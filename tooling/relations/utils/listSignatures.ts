import type ts from "typescript";

import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import { deduplicateBy } from "#modules/array/utils/deduplicateBy.ts";
import { fromEntries } from "#modules/object/utils/fromEntries.ts";
import { findParameterDeclaration } from "#tooling/relations/utils/findParameterDeclaration.ts";
import { isRest } from "#tooling/relations/utils/isRest.ts";
import { refusesNative } from "#tooling/relations/utils/refusesNative.ts";
import type { Signature } from "#extensions/relations/types";

/**
 * The native a helper covers, `leading` being how many arguments the helper takes
 * before those of the native.
 */
interface CoveredNative {
  readonly type: ts.Type;
  readonly leading: number;
}

function readMaximum({ parameters }: ts.Signature): number | null {
  const last = parameters.at(-1);

  return last && isRest(last) ? null : parameters.length;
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
  covered: CoveredNative | undefined,
): Signature {
  const { parameters } = signature;

  const required = parameters.findIndex((parameter) => {
    const declaration = findParameterDeclaration(parameter);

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

  const minimum = required === -1 ? parameters.length : required;

  const refused = parameters.findIndex((parameter, position) => {
    return (
      covered !== undefined &&
      position >= minimum &&
      refusesNative(
        checker,
        parameter,
        covered.type,
        position - covered.leading,
      )
    );
  });

  return {
    minimum,
    maximum: refused === -1 ? readMaximum(signature) : refused,
    callbacks: fromEntries(callbacks),
  };
}

/**
 * Lists the distinct ways to call what has the type `type` in place of the
 * native `covered`, up to an optional argument it takes otherwise, none when
 * it has no call signature.
 */
export function listSignatures(
  checker: ts.TypeChecker,
  type: ts.Type,
  covered: CoveredNative | undefined,
): readonly Signature[] {
  return deduplicateBy(
    type
      .getCallSignatures()
      .map((signature) => readSignature(checker, signature, covered)),
    (signature) => JSON.stringify(signature),
  );
}
