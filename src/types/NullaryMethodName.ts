import type { Callee } from "#types/Callee.ts";
import type { MethodName } from "#types/MethodName.ts";

/**
 * Returns the names of all methods of the given type that take no arguments at
 * all, that only have optional arguments or that take a single rest parameter.
 * A union counts a name only when every member holds such a method under it.
 */
export type NullaryMethodName<Target> = MethodName<Target, Callee<any, []>>;
