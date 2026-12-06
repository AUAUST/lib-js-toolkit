import { describe, expect, expectTypeOf, test } from "vitest";

import { only } from "@auaust/toolkit/object";

describe("only", () => {
  test("returns the only string-keyed entry, ignoring symbol keys", () => {
    const result = only({ [Symbol()]: 1, a: 2 as const });

    expect(result).toEqual(["a", 2]);
    expectTypeOf(result).toEqualTypeOf<["a", 2] | undefined>();
  });

  test("returns undefined for no entry or several entries", () => {
    expect(only({})).toBeUndefined();
    expect(only({ a: 1, b: 2 })).toBeUndefined();
  });
});
