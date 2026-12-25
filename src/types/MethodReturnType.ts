/**
 * The return type of a method given by name, or `never` when that member
 * is not a function.
 */
export type MethodReturnType<
  Target,
  Name extends keyof Target,
> = Target[Name] extends infer Fn
  ? Fn extends (...args: any[]) => infer R
    ? R
    : never
  : never;
