import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { isString } from "#modules/string/guards/isString.ts";

/**
 * Gives the string `message` of an error or any other object, own or inherited;
 * otherwise what `String` returns, or `"[object Object]"` when conversion fails.
 *
 * @pure
 */
export function toMessage(input: unknown): string {
  return readMessage(input) ?? toText(input);
}

function readMessage(input: unknown): string | undefined {
  if (!isContainer(input)) {
    return;
  }

  try {
    const message: unknown = Reflect.get(input, "message");

    return isString(message) ? message : undefined;
  } catch {
    return;
  }
}

function toText(input: unknown): string {
  try {
    return String(input);
  } catch {
    return "[object Object]";
  }
}
