import { describe, expect, expectTypeOf, test } from "vitest";

import { only } from "@auaust/toolkit/iterable";

describe("only", () => {
  test("returns the value of a single-value source", () => {
    const result = only(new Set([1]));

    expect(result).toBe(1);
    expectTypeOf(result).toEqualTypeOf<number | undefined>();
  });

  test("reads two values of a longer source and closes it", () => {
    let reads = 0;
    let closed = false;

    function* source() {
      try {
        for (const value of [1, 2, 3]) {
          reads++;

          yield value;
        }
      } finally {
        closed = true;
      }
    }

    expect(only(source())).toBeUndefined();
    expect(reads).toBe(2);
    expect(closed).toBe(true);
  });

  test("returns undefined for no value, several values or nullish", () => {
    expect(only([])).toBeUndefined();
    expect(only([1, undefined])).toBeUndefined();
    expect(only([undefined])).toBeUndefined();
    expect(only(null)).toBeUndefined();
    expect(() => only(42 as never)).toThrow(TypeError);
  });
});
