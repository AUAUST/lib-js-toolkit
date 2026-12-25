import { isBetween } from "#modules/number/utils/isBetween.ts";

/**
 * Returns `function bounded`, telling whether its candidate lies within `min`
 * and `max` as `number.isBetween` does.
 *
 * @pure
 */
export function between(
  min: number | bigint,
  max: number | bigint,
): (candidate: number | bigint) => boolean {
  return function bounded(candidate) {
    return isBetween(candidate, min, max);
  };
}
