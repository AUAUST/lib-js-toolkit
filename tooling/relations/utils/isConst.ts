import ts from "typescript";

function hasConstParameter(type: ts.Type): boolean {
  return type.getCallSignatures().some(({ typeParameters = [] }) => {
    return typeParameters.some(({ symbol }) => {
      return symbol.declarations?.some((declaration) => {
        return (
          (ts.getCombinedModifierFlags(declaration) &
            ts.ModifierFlags.Const) !==
          0
        );
      });
    });
  });
}

/**
 * Tells whether a helper infers the literals written in its call as constants,
 * where its native widens them.
 */
export function isConst(helper: ts.Type, native: ts.Type): boolean {
  return hasConstParameter(helper) && !hasConstParameter(native);
}
