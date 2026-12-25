/**
 * A function, with its receiver as last type parameter. Use `Callee` to
 * accept a `Callable` too.
 */
export type Fn<
  Return = any,
  Arguments extends readonly any[] = any[],
  This = any,
> = (this: This, ...args: Arguments) => Return;
