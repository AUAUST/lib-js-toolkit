import { toBoolean } from "#modules/boolean/utils/toBoolean.ts";
import { filled } from "#modules/general/utils/filled.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { isString } from "#modules/string/guards/isString.ts";
import { toLowerCase } from "#modules/string/utils/toLowerCase.ts";
import { trim } from "#modules/string/utils/trim.ts";

/**
 * Interprets a value as a boolean: `"false"`, `"0"`, blank strings, zero and
 * empty containers are `false`; never mutates its input.
 *
 * @pure
 */
export function parseBoolean(input: unknown): boolean {
  if (input == null) {
    return false;
  }

  if (isString(input)) {
    const normalized = toLowerCase(trim(input));

    return normalized !== "" && normalized !== "false" && normalized !== "0";
  }

  if (isObject(input)) {
    return filled(input);
  }

  return toBoolean(input);
}
