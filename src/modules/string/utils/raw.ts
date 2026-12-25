/**
 * Builds a string from a template's raw text, escape sequences left uninterpreted,
 * interleaved with the substitutions.
 *
 * @throws {TypeError} when the template or its `raw` property is nullish.
 * @pure
 * @native equal String.raw
 */
export const raw = /* @__PURE__ */ Reflect.get(String, "raw");
