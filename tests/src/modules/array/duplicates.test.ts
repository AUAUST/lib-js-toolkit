import { describe, expect, expectTypeOf, test } from "vitest";

import { duplicates } from "@auaust/toolkit/array";

describe("duplicates", () => {
  test("gives each repeated item once, in the order of first repeats", () => {
    const result = duplicates([1, 2, 2, 1, Number.NaN, 2, Number.NaN, 3]);

    expect(result).toEqual([2, 1, Number.NaN]);
    expectTypeOf(result).toEqualTypeOf<number[]>();
  });

  test("skips holes", () => {
    // eslint-disable-next-line no-sparse-arrays -- holes are the case under test
    const sparse = [, ,];

    expect(duplicates(sparse)).toEqual([]);
  });

  test("passes nullish through", () => {
    expect(duplicates(null)).toBeUndefined();
  });
});
