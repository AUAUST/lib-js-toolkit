/**
 * Converts any value to a boolean by truthiness, as `!!value`; never
 * mutates its input.
 *
 * @pure
 * @shorthand b
 * @native equal Boolean
 */
export function toBoolean<Input extends boolean>(input: Input): Input;
export function toBoolean(input: unknown): boolean;
export function toBoolean(input: unknown): boolean {
  return !!input;
}
