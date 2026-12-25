import type { CallSignature } from "#types/CallSignature.ts";

/**
 * The parameters of a method given by name, as a read-only tuple, or `never`
 * when that member is neither a function nor a `Callable`.
 */
export type MethodParameters<Target, Name extends keyof Target> = CallSignature<
  Target[Name]
> extends infer Fn
  ? Fn extends (...args: infer P) => any
    ? Readonly<P>
    : never
  : never;
