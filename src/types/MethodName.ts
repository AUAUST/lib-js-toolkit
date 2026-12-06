import type { Callee } from "#types/Callee.ts";

type MemberHoldsMethod<
  Target,
  Name extends keyof Target,
  Method extends Callee,
> = Target extends unknown
  ? [Exclude<Target[Name], undefined>] extends [never]
    ? false
    : [Exclude<Target[Name], undefined>] extends [Method]
      ? true
      : false
  : never;

/**
 * Returns the names of the methods fitting `Method` of the given type,
 * primitives and arrays included. A union counts a name only when every member
 * holds such a method.
 */
export type MethodName<
  Target,
  Method extends Callee = Callee,
> = keyof Target extends infer Name
  ? Name extends keyof Target
    ? [MemberHoldsMethod<Target, Name, Method>] extends [true]
      ? Name
      : never
    : never
  : never;
