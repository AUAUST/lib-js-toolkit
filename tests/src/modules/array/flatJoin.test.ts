import { describe, expect, expectTypeOf, test } from "vitest";

import { flatJoin } from "@auaust/toolkit/array";

describe("flatJoin", () => {
  test("joins the leaves of nested arrays at any depth", () => {
    const result = flatJoin([["a", ["b"]], "c", null], " ");

    expect(result).toBe("a b c ");
    expectTypeOf(result).toEqualTypeOf<string>();
    expect(flatJoin([1, [2, [3, [4]]]])).toBe("1,2,3,4");
    expect(flatJoin([[], "a"])).toBe("a");
  });

  test("keeps strings as leaves, at the top level or nested", () => {
    expect(flatJoin("a b", "-")).toBe("a b");
    expect(flatJoin(["ab", ["cd"]], "-")).toBe("ab-cd");
  });

  test("joins falsy leaves, nullish items and holes as join does", () => {
    const sparse: unknown[] = [undefined];

    sparse.length = 2;

    expect(flatJoin([0, false, ""], "|")).toBe("0|false|");
    expect(flatJoin([sparse, null], "|")).toBe("||");
  });

  test("flattens only arrays", () => {
    expect(flatJoin([new Set([1, 2])])).toBe("[object Set]");
  });

  test("throws on invalid arguments and passes nullish through", () => {
    expect(() => flatJoin([[Symbol()]])).toThrow(TypeError);
    expect(() => flatJoin(42 as never)).toThrow(TypeError);
    expect(flatJoin(undefined, "-")).toBeUndefined();

    expectTypeOf(flatJoin(null as string[] | null)).toEqualTypeOf<
      string | undefined
    >();
  });
});
