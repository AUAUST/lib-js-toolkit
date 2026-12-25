import { describe, expect, expectTypeOf, test, vi } from "vitest";

import { map } from "@auaust/toolkit/array";
import type { Maybe } from "@auaust/toolkit/types";

describe("map", () => {
  test("maps each item with its index into a new array", () => {
    const source = [1, 2, 3];
    const mapper = vi.fn((value: number, index: number) => value * 10 + index);
    const result = map(source, mapper);

    expect(result).toEqual([10, 21, 32]);
    expect(result).not.toBe(source);
    expect(source).toEqual([1, 2, 3]);
    expectTypeOf(result).toEqualTypeOf<number[]>();
  });

  test("keeps holes and tuple lengths", () => {
    const sparse = [1];

    sparse.length = 3;

    const result = map(sparse, String);

    expect(1 in result).toBe(false);
    expect(result).toHaveLength(3);

    expectTypeOf(map([1, "a"] as const, String)).toEqualTypeOf<
      [string, string]
    >();
  });

  test("calls a method by name on each item", () => {
    const result = map(["a", "b"], "toUpperCase");

    expect(result).toEqual(["A", "B"]);
    expectTypeOf(result).toEqualTypeOf<string[]>();
    expect(map(["a", "bc"], "padStart", 3, "-")).toEqual(["--a", "-bc"]);
  });

  test("calls array methods by name on array items", () => {
    const result = map([[1], [2, 3]], "at", -1);

    expect(result).toEqual([1, 3]);
    expectTypeOf(result).toEqualTypeOf<(number | undefined)[]>();
  });

  test("accepts only a method name every union member has", () => {
    const items: (
      { name(): string } | { name(): number; size(): number }
    )[] = [];

    expectTypeOf(map(items, "name")).toEqualTypeOf<(string | number)[]>();

    // @ts-expect-error `size` is missing from one member of the union
    map(items, "size");

    const mixed: ({ x: 1 } | { x(): 1 })[] = [];

    // @ts-expect-error `x` is not a method on every member of the union
    map(mixed, "x");
  });

  test("passes nullish through and rejects invalid mappers", () => {
    expect(map(null, String)).toBeUndefined();
    expect(() => map([1], true as never)).toThrow(TypeError);

    expectTypeOf(map([1] as Maybe<number[]>, String)).toEqualTypeOf<
      string[] | undefined
    >();
  });

  test("copies any iterable but a string", () => {
    const result = map(new Set([1, 2]), (value) => value * 2);

    expect(result).toEqual([2, 4]);
    expectTypeOf(result).toEqualTypeOf<number[]>();
    expect(map(new Set(["a"]), "toUpperCase")).toEqual(["A"]);

    const sparse = [1];

    sparse[2] = 3;

    expect(1 in map(sparse, String)).toBe(false);
  });

  test("throws on a string or a non-iterable", () => {
    // @ts-expect-error a string is rejected
    expect(() => map("ab", String)).toThrow(TypeError);
    expect(() => map({} as never, String)).toThrow(TypeError);
  });

  test("passes a callback two arguments", () => {
    const [received] = map(["a"], (...args) => args);

    expect(received).toEqual(["a", 0]);
  });
});
