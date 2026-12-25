import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import { isObject } from "#modules/object/guards/isObject.ts";

/**
 * Resolves a set-like or an iterable, read once, to a test telling whether it
 * holds a value: a set-like through its `has`, an iterable by SameValueZero.
 *
 * @throws {TypeError} when `other` is neither iterable nor set-like.
 * @pure
 */
export function toMembership(
  other: Iterable<unknown> | { has(value: unknown): unknown },
): (value: unknown) => boolean {
  if (isObject(other) && "has" in other && isFunction(other.has)) {
    return (value) => Boolean(other.has(value));
  }

  if (!isIterable(other)) {
    throw new TypeError("Expected an iterable or a set-like.");
  }

  const members = new Set(other);

  return (value) => members.has(value);
}
