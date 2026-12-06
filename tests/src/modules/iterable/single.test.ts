import { describe, expect, expectTypeOf, test } from "vitest";

import { single } from "@auaust/toolkit/iterable";

describe("single", () => {
  test("returns the value of a single-value source", () => {
    const result = single(new Set([1]));

    expect(result).toBe(1);
    expectTypeOf(result).toEqualTypeOf<number>();
  });

  test("throws on an infinite source, having read two values and closed it", () => {
    let reads = 0;
    let closed = false;

    function* source() {
      try {
        while (true) {
          yield reads++;
        }
      } finally {
        closed = true;
      }
    }

    expect(() => single(source())).toThrow(
      new RangeError("Expected exactly one value, found several."),
    );

    expect(reads).toBe(2);
    expect(closed).toBe(true);
  });

  test("throws for no value and returns undefined for a nullish source", () => {
    expect(() => single([])).toThrow(
      new RangeError("Expected exactly one value, found none."),
    );

    expect(single([undefined])).toBeUndefined();
    expect(single(null)).toBeUndefined();
    expect(() => single(42 as never)).toThrow(TypeError);
  });
});
