import { describe, expect, test } from "vitest";

import { create, hasValue } from "@auaust/toolkit/object";

describe("hasValue", () => {
  test("compares the value at a key by SameValueZero", () => {
    expect(hasValue({ a: NaN }, "a", NaN)).toBe(true);
    expect(hasValue({ a: 0 }, "a", -0)).toBe(true);
    expect(hasValue({ a: 1 }, "a", "1")).toBe(false);
  });

  test("reads inherited keys", () => {
    expect(hasValue(create({ a: 1 }), "a", 1)).toBe(true);
  });

  test("requires the key to exist", () => {
    expect(hasValue({}, "a", undefined)).toBe(false);
    expect(hasValue({ a: undefined }, "a", undefined)).toBe(true);
    expect(hasValue(null, "a", undefined)).toBe(false);
  });
});
