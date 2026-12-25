import { describe, expect, expectTypeOf, test } from "vitest";

import { deduplicate } from "@auaust/toolkit/array";

describe("deduplicate", () => {
  test("compacts the same array to first occurrences", () => {
    const array = [1, NaN, 1, NaN];
    const result = deduplicate(array);

    expect(result).toBe(array);
    expect(array).toEqual([1, NaN]);
    expectTypeOf(result).toEqualTypeOf<number[]>();
  });

  test("passes nullish through", () => {
    expect(deduplicate(null)).toBeUndefined();
  });

  test("rejects an array-like that is not an array", () => {
    const arrayLike = {
      0: { id: 1 },
      length: 1,
    };

    expect(() => deduplicate(arrayLike as never)).toThrow(
      new TypeError("Expected an array."),
    );
  });

  test("leaves holes out", () => {
    // eslint-disable-next-line no-sparse-arrays -- holes are the subject
    const sparse = [1, , 2, , 1];

    expect(deduplicate(sparse)).toEqual([1, 2]);
  });
});
