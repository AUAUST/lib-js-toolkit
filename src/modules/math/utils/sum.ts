/**
 * Adds the addends together; none gives `0`.
 *
 * @pure
 */
export function sum(...addends: number[]): number {
  let value = 0;

  for (const addend of addends) {
    value += addend;
  }

  return value;
}
