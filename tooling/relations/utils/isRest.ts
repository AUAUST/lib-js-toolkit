import type ts from "typescript";

import { findParameterDeclaration } from "#tooling/relations/utils/findParameterDeclaration.ts";

/**
 * Tells whether `parameter` is a rest parameter.
 */
export function isRest(parameter: ts.Symbol): boolean {
  return findParameterDeclaration(parameter)?.dotDotDotToken !== undefined;
}
