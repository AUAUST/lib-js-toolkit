import { isError } from "#modules/error/guards/isError.ts";
import { isString } from "#modules/string/guards/isString.ts";
import { inspect } from "#modules/string/utils/inspect.ts";

/**
 * Describes any input a `catch` or a rejection gives: an error by its message,
 * a string as is, any other value as `inspect` writes it.
 *
 * @pure
 */
export function toMessage(input: unknown): string {
  if (isError(input)) {
    return input.message;
  }

  return isString(input) ? input : inspect(input);
}
