import { describe, expect, test } from "vitest";

import { create, hasOwnValue } from "@auaust/toolkit/object";

describe("hasOwnValue", () => {
  test("compares the value at an own key by SameValueZero", () => {
    expect(hasOwnValue({ a: NaN }, "a", NaN)).toBe(true);
    expect(hasOwnValue({ a: 1 }, "a", 2)).toBe(false);
    expect(hasOwnValue({}, "a", undefined)).toBe(false);
  });

  test("ignores inherited keys", () => {
    expect(hasOwnValue(create({ a: 1 }), "a", 1)).toBe(false);
  });

  test("throws on a nullish target, as hasOwn", () => {
    expect(() => hasOwnValue(null, "a", undefined)).toThrow(TypeError);
  });
});
