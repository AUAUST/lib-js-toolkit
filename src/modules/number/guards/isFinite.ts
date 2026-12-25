/**
 * @pure
 * @native equal Number.isFinite
 */
export const isFinite = /* @__PURE__ */ Reflect.get(Number, "isFinite") as {
  (candidate: number): boolean;
  (candidate: unknown): candidate is number;
};
