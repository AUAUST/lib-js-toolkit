import type { Maybe } from "#types";

/**
 * Returns the only item of an array; a hole reads as `undefined`. A nullish
 * array returns `undefined`.
 *
 * @throws {RangeError} when the array holds no item or several.
 * @pure
 */
export function single<Items extends readonly unknown[]>(
  array: Items,
): Items[number];
export function single<Items extends readonly unknown[]>(
  array: Maybe<Items>,
): Items[number] | undefined;
export function single(array: Maybe<readonly unknown[]>): unknown {
  if (array == null) {
    return;
  }

  if (array.length !== 1) {
    throw new RangeError(
      `Expected exactly one item, found ${array.length === 0 ? "none" : "several"}.`,
    );
  }

  return array[0];
}
