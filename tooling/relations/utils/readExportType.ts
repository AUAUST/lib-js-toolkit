import type ts from "typescript";

/**
 * Reads the type of what `file` exports as `name`, `undefined` when it exports
 * nothing so named.
 */
export function readExportType(
  program: ts.Program,
  file: string,
  name: string,
): ts.Type | undefined {
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(file);
  const module = source && checker.getSymbolAtLocation(source);
  const symbol = module && checker.tryGetMemberInModuleExports(name, module);

  return symbol && checker.getTypeOfSymbol(symbol);
}
