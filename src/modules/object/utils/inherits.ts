/**
 * Tells whether `prototype`, such as `Animal.prototype`, never the class,
 * is on the prototype chain of `candidate`. Unlike `instanceof`, it ignores
 * `Symbol.hasInstance`; another realm's or package copy's objects do not match.
 *
 * @pure
 * @native variant Object.prototype.isPrototypeOf
 */
export function inherits<Prototype extends object>(
  candidate: NoInfer<Prototype>,
  prototype: Prototype,
): boolean;
/**
 * Narrows a candidate not already typed as the prototype.
 */
export function inherits<Prototype extends object>(
  candidate: unknown,
  prototype: Prototype,
): candidate is Prototype;
export function inherits(candidate: unknown, prototype: object): boolean {
  return Reflect.apply(Object.prototype.isPrototypeOf, prototype, [candidate]);
}
