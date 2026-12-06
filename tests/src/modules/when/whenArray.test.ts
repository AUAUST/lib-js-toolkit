import { describe, expect, expectTypeOf, test } from "vitest";

import { whenArray } from "@auaust/toolkit";

describe("whenArray", () => {
  test("resolves the branch the guard selects", () => {
    expect(whenArray([1], (a) => a.length, 0)).toBe(1);
    expect(whenArray("a", (a) => a.length, 0)).toBe(0);
  });

  test("passes a union's array members and the rest to their branches", () => {
    const candidate = ["a"] as readonly string[] | number;

    expect(
      whenArray(
        candidate,
        (items) => {
          expectTypeOf(items).toEqualTypeOf<readonly string[]>();

          return items.length;
        },
        (rest) => {
          expectTypeOf(rest).toEqualTypeOf<number>();

          return rest;
        },
      ),
    ).toBe(1);

    expectTypeOf(whenArray(candidate)).toEqualTypeOf<
      readonly string[] | undefined
    >();

    expectTypeOf(whenArray(candidate as unknown)).toEqualTypeOf<
      any[] | undefined
    >();
  });
});
