/**
 * Resolves to `IfTrue` when `T` is a number literal, else to `IfFalse`, each
 * member of a union on its own.
 */
export type IsNumberLiteral<
  T,
  IfTrue = true,
  IfFalse = IfTrue extends true ? false : never,
> = T extends number ? (number extends T ? IfFalse : IfTrue) : IfFalse;
