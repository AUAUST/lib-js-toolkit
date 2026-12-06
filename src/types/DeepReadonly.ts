import type { Constructor } from "#types/Constructor.ts";
import type { Fn } from "#types/Fn.ts";

/**
 * Makes every property readonly at every level, tuples and arrays included,
 * leaving primitives, functions and constructors as they are.
 */
export type DeepReadonly<Value> = Value extends Fn | Constructor
  ? Value
  : Value extends object
    ? { readonly [Key in keyof Value]: DeepReadonly<Value[Key]> }
    : Value;
