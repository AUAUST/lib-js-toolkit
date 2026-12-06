import { describe, expect, expectTypeOf, test } from "vitest";

import { single } from "@auaust/toolkit/object";

describe("single", () => {
  test("returns the only string-keyed entry, ignoring symbol keys", () => {
    const result = single({ [Symbol()]: 1, a: 2 as const });

    expect(result).toEqual(["a", 2]);
    expectTypeOf(result).toEqualTypeOf<["a", 2]>();
  });

  test("throws for no entry or several entries", () => {
    expect(() => single({})).toThrow(
      new RangeError("Expected exactly one entry, found none."),
    );

    expect(() => single({ a: 1, b: 2 })).toThrow(
      new RangeError("Expected exactly one entry, found several."),
    );
  });
});
