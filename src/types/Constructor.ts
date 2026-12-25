/**
 * A class or function called with `new`; abstract classes are excluded.
 */
export type Constructor<
  Instance = any,
  Args extends readonly any[] = any[],
> = new (...args: Args) => Instance;
