import { empty } from "#modules/general/utils/empty.ts";
import type { FilledValue } from "#types";

/**
 * Checks for values that are not empty, respecting custom emptiness protocols.
 *
 * @pure
 */
export function filled<Value>(value: Value): value is FilledValue<Value> {
  return !empty(value);
}

export type { FilledValue } from "#types/FilledValue.ts";
