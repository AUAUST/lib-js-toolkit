import { count } from "#modules/general/utils/count.ts";
import { memberValue } from "#modules/general/utils/memberValue.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";
import { emptiable } from "#modules/protocol/symbols";
import { implementsProtocol } from "#modules/protocol/utils/implementsProtocol.ts";
import { isString } from "#modules/string/guards/isString.ts";
import { trim } from "#modules/string/utils/trim.ts";
import type { EmptyValueOf } from "#types";

/**
 * Checks for nullish values, blank strings, empty containers, or custom emptiness.
 *
 * @pure
 */
export function empty<Value>(input: Value): input is EmptyValueOf<Value> {
  if (input == null) {
    return true;
  }

  if (isNumber(input)) {
    return false;
  }

  if (isString(input)) {
    return trim(input) === "";
  }

  if (implementsProtocol(emptiable, input)) {
    return !!memberValue(input, emptiable);
  }

  return count(input) === 0;
}

export type { EmptyValue } from "#types/EmptyValue.ts";
export type { EmptyValueOf } from "#types/EmptyValueOf.ts";
