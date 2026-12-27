import ts from "typescript";

type Derivation =
  | "access"
  | "conditional"
  | "key"
  | "mapped"
  | "parameter"
  | "predicate";

function hasObjectFlag(type: ts.Type, flag: ts.ObjectFlags): boolean {
  return (
    (type.flags & ts.TypeFlags.Object) !== 0 &&
    ((type as ts.ObjectType).objectFlags & flag) !== 0
  );
}

function listDerivations(
  checker: ts.TypeChecker,
  type: ts.Type,
): readonly Derivation[] {
  if (type.isUnionOrIntersection()) {
    return type.types.flatMap((member) => listDerivations(checker, member));
  }

  if ((type.flags & ts.TypeFlags.Conditional) !== 0) {
    return ["conditional"];
  }

  if ((type.flags & ts.TypeFlags.Index) !== 0) {
    return ["key"];
  }

  if ((type.flags & ts.TypeFlags.IndexedAccess) !== 0) {
    return ["access"];
  }

  if (type.isTypeParameter()) {
    return ["parameter"];
  }

  if (hasObjectFlag(type, ts.ObjectFlags.Mapped)) {
    return ["mapped", "conditional"];
  }

  return hasObjectFlag(type, ts.ObjectFlags.Reference)
    ? checker
        .getTypeArguments(type as ts.TypeReference)
        .flatMap((argument) => listDerivations(checker, argument))
    : [];
}

function listResultDerivations(
  checker: ts.TypeChecker,
  type: ts.Type,
): ReadonlySet<Derivation> {
  return new Set(
    type.getCallSignatures().flatMap((signature) => {
      const guarded = checker.getTypePredicateOfSignature(signature)?.type;

      return guarded
        ? ["predicate" as const, ...listDerivations(checker, guarded)]
        : listDerivations(checker, checker.getReturnTypeOfSignature(signature));
    }),
  );
}

/**
 * Tells whether a helper types its result from its input in a way its native
 * does not, as by narrowing it or by an object's literal keys.
 */
export function isRefined(
  checker: ts.TypeChecker,
  helper: ts.Type,
  native: ts.Type,
): boolean {
  return !listResultDerivations(checker, helper).isSubsetOf(
    listResultDerivations(checker, native),
  );
}
