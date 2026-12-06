import type { Maybe } from "#types";

/**
 * Returns the only item of an array, or `undefined` when it holds none or several;
 * a hole reads as `undefined`. A nullish array returns `undefined`.
 *
 * @pure
 */
export function only<Items extends readonly unknown[]>(
  array: Maybe<Items>,
): Items[number] | undefined {
  return array?.length === 1 ? array[0] : undefined;
}
