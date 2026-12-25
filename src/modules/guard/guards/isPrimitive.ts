import type { Primitive } from "#types";

/**
 * Checks for anything but an object or a function; `null` passes, boxed
 * primitives fail.
 *
 * @pure
 */
export function isPrimitive(candidate: unknown): candidate is Primitive {
  return (
    candidate === null ||
    (typeof candidate !== "object" && typeof candidate !== "function")
  );
}
