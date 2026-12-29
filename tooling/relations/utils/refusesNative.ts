import type ts from "typescript";

import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import { isRest } from "#tooling/relations/utils/isRest.ts";

/**
 * Reads the widest type `parameter` takes, whatever its type parameters.
 */
function readTaken(checker: ts.TypeChecker, parameter: ts.Symbol): ts.Type {
  const type = checker.getTypeOfSymbol(parameter);

  return checker.getBaseConstraintOfType(type) ?? type;
}

/**
 * Tells whether `parameter` takes nothing a native accepts there, `position`
 * counting the arguments of the native; `false` when it accepts none, or either
 * takes a list of arguments.
 */
export function refusesNative(
  checker: ts.TypeChecker,
  parameter: ts.Symbol,
  native: ts.Type,
  position: number,
): boolean {
  if (isRest(parameter)) {
    return false;
  }

  const taken = readTaken(checker, parameter);

  const counterparts = native.getCallSignatures().flatMap((signature) => {
    const counterpart = signature.parameters[position];

    return counterpart ? [counterpart] : [];
  });

  return (
    isNonEmptyArray(counterparts) &&
    !counterparts.some((counterpart) => {
      return (
        isRest(counterpart) ||
        checker.isTypeAssignableTo(readTaken(checker, counterpart), taken)
      );
    })
  );
}
