/**
 * Flattens an intersection into a single object type, dropping call signatures.
 */
export type Simplify<T> = {
  [K in keyof T]: T[K];
} & {};
