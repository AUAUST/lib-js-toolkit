/**
 * Divides a value by each divisor in turn, following `/`: dividing by zero
 * gives an infinity or `NaN`.
 *
 * @pure
 */
export function div(value: number, ...divisors: number[]): number {
  for (const divisor of divisors) {
    value /= divisor;
  }

  return value;
}
