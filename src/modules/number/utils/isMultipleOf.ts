import { isBigInt } from "#modules/guard/guards/isBigInt.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";

/**
 * Returns whether the value is a whole multiple of the divisor; `false` for a
 * `NaN` or infinite value and for a zero or `NaN` divisor.
 *
 * @throws {TypeError} When the operands are not two numbers or two bigints.
 * @pure
 */
export function isMultipleOf(value: number, divisor: number): boolean;
export function isMultipleOf(value: bigint, divisor: bigint): boolean;
export function isMultipleOf(
  value: number | bigint,
  divisor: number | bigint,
): boolean {
  if (isNumber(value) && isNumber(divisor)) {
    return value % divisor === 0;
  }

  if (isBigInt(value) && isBigInt(divisor)) {
    return divisor !== 0n && value % divisor === 0n;
  }

  throw new TypeError("Expected two numbers or two bigints.");
}
