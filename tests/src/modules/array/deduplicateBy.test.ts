import { describe, expect, expectTypeOf, test } from "vitest";

import { deduplicateBy } from "@auaust/toolkit/array";

describe("deduplicateBy", () => {
  test("compacts the same array to the first item per member key", () => {
    const first = { id: 1 };
    const third = { id: 2 };
    const array = [first, { id: 1 }, third, { id: 2 }];
    const result = deduplicateBy(array, "id");

    expect(result).toBe(array);
    expect(array).toHaveLength(2);
    expect(array[0]).toBe(first);
    expect(array[1]).toBe(third);
    expectTypeOf(result).toEqualTypeOf<{ id: number }[]>();
  });

  test("propagates the keyer's error", () => {
    const array = [1, 1, 2, 3];

    expect(() => {
      return deduplicateBy(array, (value) => {
        if (value === 3) {
          throw new Error("key");
        }

        return value;
      });
    }).toThrow("key");
  });

  test("throws on an invalid keyer and passes nullish through", () => {
    expect(() => deduplicateBy([1], {} as never)).toThrow(TypeError);
    expect(deduplicateBy(null as number[] | null, () => 0)).toBeUndefined();
  });

  test("rejects an array-like that is not an array", () => {
    const arrayLike = {
      0: { id: 1 },
      length: 1,
    };

    expect(() => deduplicateBy(arrayLike as never, "id")).toThrow(
      new TypeError("Expected an array."),
    );
  });
});
