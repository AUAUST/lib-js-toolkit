import { isArray } from "#modules/array/guards/isArray.ts";
import { every } from "#modules/array/utils/every.ts";
import { toFunction } from "#modules/function/utils/toFunction.ts";
import type { BivariantTypeGuard, Callee } from "#types";

/**
 * Returns `function listed`, accepting an array whose every item the predicate
 * accepts, an empty one included; holes are skipped. The predicate receives each
 * item with its index and the same `this`.
 *
 * @throws {TypeError} when the predicate is not callable.
 * @pure
 */
export function arrayOf<Item>(
  predicate: BivariantTypeGuard<Item>,
): (candidate: unknown) => candidate is Item[];
export function arrayOf(
  predicate: Callee<unknown, [item: unknown, index: number]>,
): (candidate: unknown) => candidate is unknown[];
export function arrayOf(
  predicate: Callee<unknown, [item: unknown, index: number]>,
): (candidate: unknown) => candidate is unknown[] {
  const accepts = toFunction(predicate);

  return function listed(
    this: unknown,
    candidate: unknown,
  ): candidate is unknown[] {
    return (
      isArray(candidate) &&
      every(candidate, (item, index) => {
        return Reflect.apply(accepts, this, [item, index]);
      })
    );
  };
}
