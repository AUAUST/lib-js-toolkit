import { describe, expect, expectTypeOf, test } from "vitest";

import { single } from "@auaust/toolkit/array";

describe("single", () => {
  test("returns the item of a single-item array", () => {
    const result = single(["a"] as const);

    expect(result).toBe("a");
    expectTypeOf(result).toEqualTypeOf<"a">();
  });

  test("returns an undefined item without throwing", () => {
    expect(single([undefined])).toBeUndefined();
  });

  test("throws for no item or several items", () => {
    expect(() => single([])).toThrow(
      new RangeError("Expected exactly one item, found none."),
    );

    expect(() => single([1, 2])).toThrow(
      new RangeError("Expected exactly one item, found several."),
    );
  });

  test("returns undefined for a nullish array", () => {
    const result = single(null as string[] | null);

    expect(result).toBeUndefined();
    expectTypeOf(result).toEqualTypeOf<string | undefined>();
  });
});
