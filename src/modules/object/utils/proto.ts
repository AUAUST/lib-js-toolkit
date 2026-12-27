/**
 * Returns the prototype, that of its wrapper for a primitive, `null` when it has
 * none; a nullish target returns `undefined`.
 *
 * @pure
 * @native nullsafe Object.getPrototypeOf
 */
export function proto<Prototype = any>(target: {}): Prototype | null;
export function proto<Prototype = any>(
  target: unknown,
): Prototype | null | undefined;
export function proto(target: unknown) {
  return target == null ? undefined : Object.getPrototypeOf(target);
}
