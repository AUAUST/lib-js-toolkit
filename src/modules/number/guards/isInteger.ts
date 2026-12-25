/**
 * @pure
 * @native equal Number.isInteger
 */
export const isInteger = /* @__PURE__ */ Reflect.get(Number, "isInteger") as {
  (candidate: number): boolean;
  (candidate: unknown): candidate is number;
};
