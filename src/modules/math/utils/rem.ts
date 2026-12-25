/**
 * Takes the remainder by each divisor in turn, following `%`: the result keeps
 * the sign of `value`.
 *
 * @pure
 */
export function rem(value: number, ...remainders: number[]): number {
  for (const remainder of remainders) {
    value %= remainder;
  }

  return value;
}
