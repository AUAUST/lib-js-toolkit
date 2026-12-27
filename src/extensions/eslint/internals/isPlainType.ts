import type { Type, TypeChecker } from "typescript";

/**
 * Tells whether `type`, nullish aside, is `string`, `number` or an array of any
 * length, about which a helper's types can tell no more than the native's.
 */
export function isPlainType(checker: TypeChecker, type: Type): boolean {
  const present = type.getNonNullableType();

  return (
    present === checker.getStringType() ||
    present === checker.getNumberType() ||
    checker.isArrayType(present)
  );
}
