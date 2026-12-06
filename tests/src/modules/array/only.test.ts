import { describe, expect, expectTypeOf, test } from "vitest";

import { only } from "@auaust/toolkit/array";

describe("only", () => {
  test("returns the item of a single-item array", () => {
    const result = only(["a"] as const);

    expect(result).toBe("a");
    expectTypeOf(result).toEqualTypeOf<"a" | undefined>();
  });

  test("returns undefined for no item, several items or nullish", () => {
    expect(only([])).toBeUndefined();
    expect(only([1, 2])).toBeUndefined();
    expect(only([undefined])).toBeUndefined();
    expect(only(null)).toBeUndefined();
  });
});
