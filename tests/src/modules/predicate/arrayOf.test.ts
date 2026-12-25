import { describe, expect, expectTypeOf, test, vi } from "vitest";

import { isNumber } from "@auaust/toolkit/number";
import { anyOf, arrayOf } from "@auaust/toolkit/predicate";
import { isString } from "@auaust/toolkit/string";

describe("arrayOf", () => {
  test("accepts only an array whose items all pass", () => {
    const isStringList = arrayOf(isString);
    const candidate: unknown = ["a"];

    expect(isStringList(["a", "b"])).toBe(true);
    expect(isStringList([])).toBe(true);
    expect(isStringList(["a", 1])).toBe(false);
    expect(isStringList(new Set(["a"]))).toBe(false);
    expect(isStringList("a")).toBe(false);

    if (isStringList(candidate)) {
      expectTypeOf(candidate).toEqualTypeOf<string[]>();
    }
  });

  test("skips holes and stops at the first rejected item", () => {
    const predicate = vi.fn((item: unknown) => item === 1);
    const sparse: number[] = [];

    sparse[1] = 1;
    sparse[2] = 2;
    sparse[3] = 1;

    expect(arrayOf(predicate)(sparse)).toBe(false);

    expect(predicate.mock.calls).toEqual([
      [1, 1],
      [2, 2],
    ]);
  });

  test("composes with itself and other predicates", () => {
    const isTable = arrayOf(arrayOf(isNumber));
    const isMixed = anyOf(isString, arrayOf(isString));
    const candidate: unknown = [[1], []];

    expect(isTable(candidate)).toBe(true);
    expect(isTable([[1], ["a"]])).toBe(false);
    expect(isMixed(["a"])).toBe(true);

    if (isTable(candidate)) {
      expectTypeOf(candidate).toEqualTypeOf<number[][]>();
    }
  });

  test("throws at once for a predicate that is not callable", () => {
    expect(() => arrayOf(1 as never)).toThrow(TypeError);
  });
});
