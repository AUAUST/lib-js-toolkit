import type { CallSignature } from "#types/CallSignature.ts";

/**
 * The return type of a method given by name, or `never` when that member is
 * neither a function nor a `Callable`.
 */
export type MethodReturnType<Target, Name extends keyof Target> = CallSignature<
  Target[Name]
> extends infer Fn
  ? Fn extends (...args: any[]) => infer R
    ? R
    : never
  : never;
