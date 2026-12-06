/**
 * Returns a function that ignores its arguments and `this` and, on every call,
 * fails with a fresh instance of the given class constructed with `...args`.
 * Nothing is constructed before the first call.
 *
 * @pure
 */
export function thrower<Args extends readonly unknown[]>(
  ErrorClass: new (...args: Args) => Error,
  ...args: Args
): (...args: unknown[]) => never {
  return function thrown(): never {
    throw new ErrorClass(...args);
  };
}
