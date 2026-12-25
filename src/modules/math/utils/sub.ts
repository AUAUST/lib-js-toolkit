/**
 * Subtracts each subtrahend from a value in turn; none returns it as is.
 *
 * @pure
 */
export function sub(value: number, ...subtrahends: number[]): number {
  for (const subtrahend of subtrahends) {
    value -= subtrahend;
  }

  return value;
}
