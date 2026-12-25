/**
 * The number type a string type spells, `never` when it is not written as
 * JavaScript prints that number.
 */
export type StringToNumber<T extends string> = T extends infer S
  ? S extends `${infer N extends number}`
    ? number extends N
      ? `${number}` extends S
        ? N
        : never
      : N
    : never
  : never;
