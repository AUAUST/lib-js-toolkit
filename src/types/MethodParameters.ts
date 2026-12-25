/**
 * The parameters of a method given by name, as a read-only tuple, or `never`
 * when that member is not a function.
 */
export type MethodParameters<
  Target,
  Name extends keyof Target,
> = Target[Name] extends infer Fn
  ? Fn extends (...args: infer P) => any
    ? Readonly<P>
    : never
  : never;
