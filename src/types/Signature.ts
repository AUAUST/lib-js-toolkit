/**
 * The call signature of a function without its other properties, the last one
 * when it is overloaded.
 */
export type Signature<T> = T extends (
  this: infer This,
  ...args: infer Arguments
) => infer Return
  ? (this: This, ...args: Arguments) => Return
  : never;
