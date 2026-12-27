import ts from "typescript";

import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import { deduplicateBy } from "#modules/array/utils/deduplicateBy.ts";
import { fromEntries } from "#modules/object/utils/fromEntries.ts";
import type { Signature } from "#extensions/relations/types";

/**
 * The native a helper covers, `leading` being how many arguments the helper takes
 * before those of the native.
 */
interface CoveredNative {
  readonly type: ts.Type;
  readonly leading: number;
}

function findDeclaration({
  valueDeclaration,
}: ts.Symbol): ts.ParameterDeclaration | undefined {
  return valueDeclaration !== undefined && ts.isParameter(valueDeclaration)
    ? valueDeclaration
    : undefined;
}

function isRest(parameter: ts.Symbol): boolean {
  return findDeclaration(parameter)?.dotDotDotToken !== undefined;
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
function refusesNative(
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

function readSignature(
  checker: ts.TypeChecker,
  signature: ts.Signature,
  covered: CoveredNative | undefined,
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
