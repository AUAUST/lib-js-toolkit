/**
 * Resolves to `IfTrue` when `T` is a string literal, else to `IfFalse`, each
 * member of a union on its own. Template patterns do not count as literals.
 */
export type IsStringLiteral<
  T,
  IfTrue = true,
  IfFalse = IfTrue extends true ? false : never,
> = T extends string
  ? {} extends Record<T, never>
    ? IfFalse
    : IfTrue
  : IfFalse;
