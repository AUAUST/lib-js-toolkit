/**
 * Tells whether `prototype` is on the prototype chain of `value`.
 *
 * @pure
 */
export function inherits(value: object, prototype: object): boolean {
  for (
    let current = Reflect.getPrototypeOf(value);
    current !== null;
    current = Reflect.getPrototypeOf(current)
  ) {
    if (current === prototype) {
      return true;
    }
  }

  return false;
}
