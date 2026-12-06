import { describe, expect, expectTypeOf, test } from "vitest";

import { at } from "@auaust/toolkit/iterable";

function* source() {
  yield* [1, 2, 3, 4, 5];
}

describe("at", () => {
  test("reads a negative index from the end, consuming the source once", () => {
    const iterator = source();

    const result = at(iterator, -1);

    expect(result).toBe(5);
    expect(iterator.next().done).toBe(true);
    expect(at(source(), -5)).toBe(1);
    expect(at(source(), -6)).toBeUndefined();
    expectTypeOf(result).toEqualTypeOf<number | undefined>();
  });

  test("reads a non-negative index, closing the source there", () => {
    let closed = false;

    function* tracked() {
      try {
        yield* source();
      } finally {
        closed = true;
      }
    }

    expect(at(tracked(), 1.7)).toBe(2);
    expect(closed).toBe(true);
    expect(at(source(), 5)).toBeUndefined();
  });

  test("returns undefined for an empty or nullish source", () => {
    expect(at([], 0)).toBeUndefined();
    expect(at(undefined, 0)).toBeUndefined();
    expect(() => at(42 as never, 0)).toThrow(TypeError);
  });
});
