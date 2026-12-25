/**
 * Copies an iterable or array-like into a new array, mapping each item when a
 * mapper is given. Unlike `toArray`, it always copies, even an array.
 *
 * @throws {TypeError} When the input is nullish.
 * @pure
 * @native equal Array.from
 */
export const from = /* @__PURE__ */ Reflect.get(Array, "from");
