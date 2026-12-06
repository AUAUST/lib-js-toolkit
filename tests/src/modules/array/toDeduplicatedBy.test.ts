import { describe, expect, expectTypeOf, test } from "vitest";

import { toDeduplicatedBy } from "@auaust/toolkit/array";

describe("toDeduplicatedBy", () => {
  test("copies the first item per key and leaves the input unchanged", () => {
    const array = [1, 2, 3, 4] as const;
    const result = toDeduplicatedBy(array, (value) => value % 2);

    expect(result).toEqual([1, 2]);
    expect(array).toEqual([1, 2, 3, 4]);
    expectTypeOf(result).toEqualTypeOf<(1 | 2 | 3 | 4)[]>();
  });

  test("copies from any iterable but a string by member key", () => {
    const result = toDeduplicatedBy(
      new Set([{ id: 1 }, { id: 1 }, { id: 2 }]),
      "id",
    );

    expect(result).toEqual([{ id: 1 }, { id: 2 }]);
    expectTypeOf(result).toEqualTypeOf<{ id: number }[]>();
    expect(() => toDeduplicatedBy("aa" as never, () => 0)).toThrow(TypeError);
  });

  test("passes nullish through", () => {
    expect(toDeduplicatedBy(null as number[] | null, () => 0)).toBeUndefined();
  });
});
