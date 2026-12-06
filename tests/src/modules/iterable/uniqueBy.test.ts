import { describe, expect, expectTypeOf, test } from "vitest";

import { uniqueBy } from "@auaust/toolkit/iterable";

describe("uniqueBy", () => {
  test("keeps the first value per member key", () => {
    const first = { id: 1 };
    const third = { id: 2 };
    const result = uniqueBy([first, { id: 1 }, third], "id");

    const values = [...result];

    expect(values).toHaveLength(2);
    expect(values[0]).toBe(first);
    expect(values[1]).toBe(third);

    expectTypeOf(result).toEqualTypeOf<
      IteratorObject<{ id: number }, undefined>
    >();
  });

  test("compares keys by SameValueZero without converting them", () => {
    const key = {};

    expect([...uniqueBy([1, 2], () => NaN)]).toEqual([1]);

    expect([
      ...uniqueBy([1, 2, 3], (_, index) => {
        return index < 2 ? key : {};
      }),
    ]).toEqual([1, 3]);

    expect([
      ...uniqueBy([1, 2], (value) => {
        return value === 1 ? 1 : "1";
      }),
    ]).toEqual([1, 2]);
  });

  test("throws eagerly on invalid arguments and passes nullish through", () => {
    expect(() => uniqueBy(42 as never, "id")).toThrow(TypeError);
    expect(() => uniqueBy([1], {} as never)).toThrow(TypeError);
    expect(uniqueBy(null as number[] | null, () => 0)).toBeUndefined();
  });
});
