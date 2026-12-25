/**
 * @pure
 * @native equal Number.isSafeInteger
 */
export const isSafeInteger = /* @__PURE__ */ Reflect.get(
  Number,
  "isSafeInteger",
) as {
  (candidate: number): boolean;
  (candidate: unknown): candidate is number;
};
