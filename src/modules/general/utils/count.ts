import { assertCount } from "#modules/internal/utils/assertCount.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { isPlainObject } from "#modules/object/guards/isPlainObject.ts";
import { keys } from "#modules/object/utils/keys.ts";
import { countable } from "#modules/protocol/symbols";
import { implementsProtocol } from "#modules/protocol/utils/implementsProtocol.ts";
import { isString } from "#modules/string/guards/isString.ts";
import type { Countable } from "#modules/protocol/types";

/**
 * Counts characters, own enumerable string keys of a plain object, or what a
 * `Countable`, `length` or `size` states; anything else returns `undefined`.
 *
 * @throws {RangeError} when a `Countable` returns anything but a non-negative
 * safe integer.
 * @pure
 */
export function count(
  input:
    | Countable
    | {
        /**
         * Read before `size`.
         */
        length: number;
      }
    | {
        /**
         * Read when `length` is missing or not a number.
         */
        size: number;
      },
): number;
export function count(input: unknown): number | undefined;
export function count(input: unknown): number | undefined {
  if (implementsProtocol(countable, input)) {
    const result = input[countable]();

    assertCount(result);

    return result;
  }

  if (isString(input)) {
    return input.length;
  }

  if (isPlainObject(input)) {
    return keys(input).length;
  }

  if (!isObject(input)) {
    return;
  }

  let length: unknown;

  if ("length" in input && isNumber((length = input.length))) {
    return length; // Takes care of arrays, but also several array-like objects
  }

  if ("size" in input && isNumber((length = input.size))) {
    return length; // Takes care of Maps and Sets
  }
}
