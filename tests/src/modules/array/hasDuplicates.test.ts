import { describe, expect, expectTypeOf, test } from "vitest";

import { hasDuplicates } from "@auaust/toolkit/array";

describe("hasDuplicates", () => {
  test("detects repeats by SameValueZero", () => {
    expect(hasDuplicates([NaN, 1, NaN])).toBe(true);
    expect(hasDuplicates(["a", "b"] as const)).toBe(false);
    expectTypeOf(hasDuplicates([1])).toEqualTypeOf<boolean>();
  });

  test("passes nullish through", () => {
    expect(hasDuplicates(null)).toBeUndefined();
  });

  test("leaves holes out", () => {
    // eslint-disable-next-line no-sparse-arrays -- holes are the subject
    const sparse = [1, , 2, , 1];

    expect(hasDuplicates(sparse.slice(0, 4))).toBe(false);
  });
});
