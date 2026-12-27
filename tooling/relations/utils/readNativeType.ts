import ts from "typescript";

/**
 * Reads the type of the native `members` lead to from `global`, `undefined`
 * when they lead to nothing.
 */
export function readNativeType(
  checker: ts.TypeChecker,
  global: string,
  members: readonly string[],
): ts.Type | undefined {
  const symbol = checker.resolveName(
    global,
    undefined,
    ts.SymbolFlags.Value,
    false,
  );

  return members.reduce<ts.Type | undefined>(
    (type, member) => {
      const property = type?.getProperty(member);

      return property && checker.getTypeOfSymbol(property).getNonNullableType();
    },
    symbol && checker.getTypeOfSymbol(symbol),
  );
}
