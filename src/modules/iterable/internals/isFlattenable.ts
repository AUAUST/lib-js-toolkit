import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";

/** @pure */
export function isFlattenable(
  candidate: unknown,
): candidate is Iterable<unknown> & object {
  return isContainer(candidate) && isIterable(candidate);
}
