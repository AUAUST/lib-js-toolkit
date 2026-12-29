import ts from "typescript";

/**
 * Finds the declaration of a parameter, `undefined` for any other symbol.
 */
export function findParameterDeclaration({
  valueDeclaration,
}: ts.Symbol): ts.ParameterDeclaration | undefined {
  return valueDeclaration !== undefined && ts.isParameter(valueDeclaration)
    ? valueDeclaration
    : undefined;
}
