/**
 * Resolves to `IfTrue` when `T` is a unique symbol, else to `IfFalse`, each
 * member of a union on its own.
 */
export type IsSymbolLiteral<
  T,
  IfTrue = true,
  IfFalse = IfTrue extends true ? false : never,
> = T extends symbol ? (symbol extends T ? IfFalse : IfTrue) : IfFalse;
