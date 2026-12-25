/**
 * @pure
 * @native equal Number.isNaN
 */
export const isNaN = /* @__PURE__ */ Reflect.get(Number, "isNaN") as {
  (candidate: number): boolean;
  (candidate: unknown): candidate is number;
};
