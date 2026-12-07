import { describe, expect, expectTypeOf, test } from "vitest";

import { flatJoin } from "@auaust/toolkit/iterable";

describe("flatJoin", () => {
  test("joins the leaves of nested iterables at any depth", () => {
    expect(flatJoin(new Set([1, new Set([2, [3]])]))).toBe("1,2,3");

    const result = flatJoin([["a", ["b"]], "c", null], " ");

    expectTypeOf(result).toEqualTypeOf<string>();
    expect(result).toBe("a b c ");
  });

  test("keeps strings as leaves, at the top level or nested", () => {
    expect(flatJoin("a b", "-")).toBe("a b");
    expect(flatJoin(new Set(["ab", ["cd"]]), "-")).toBe("ab-cd");
  });

  test("joins falsy leaves of a lazy source", () => {
    function* source() {
      yield 0;

      yield [false, ""];
    }

    expect(flatJoin(source(), "|")).toBe("0|false|");
  });

  test("throws on invalid arguments and passes nullish through", () => {
    expect(() => flatJoin(42 as never)).toThrow(TypeError);
    expect(() => flatJoin("a", 1 as never)).toThrow(TypeError);
    expect(() => flatJoin([[Symbol()]])).toThrow(TypeError);
    expect(flatJoin(null)).toBeUndefined();

    expectTypeOf(flatJoin(null as string[] | null)).toEqualTypeOf<
      string | undefined
    >();
  });
});
