/**
 * Multiplies the factors together; none gives `1`.
 *
 * @pure
 */
export function mul(...factors: number[]): number {
  let value = 1;

  for (const factor of factors) {
    value *= factor;
  }

  return value;
}
