import { describe, expect, expectTypeOf, test } from "vitest";

import { duplicates } from "@auaust/toolkit/iterable";

describe("duplicates", () => {
  test("gives each repeated item once, in the order of first repeats", () => {
    const result = duplicates([1, 2, 2, 1, Number.NaN, 2, Number.NaN, 3]);

    expect([...result]).toEqual([2, 1, Number.NaN]);
    expectTypeOf(result).toEqualTypeOf<IteratorObject<number, undefined>>();
  });

  test("passes nullish through", () => {
    expect(duplicates(null)).toBeUndefined();
  });
});
