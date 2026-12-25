import { describe, expect, expectTypeOf, test } from "vitest";

import { partition } from "@auaust/toolkit/array";
import { isNumber } from "@auaust/toolkit/guard";
import type { Maybe } from "@auaust/toolkit/types";

describe("partition", () => {
  test("splits accepted items from the rest, narrowing both sides", () => {
    const source = [1, "a", 2];
    const result = partition(source, isNumber);

    expect(result).toEqual([[1, 2], ["a"]]);
    expect(source).toEqual([1, "a", 2]);
    expectTypeOf(result).toEqualTypeOf<[number[], string[]]>();
  });

  test("splits by a named member and keeps a wide type without a guard", () => {
    const items = [{ active: true }, { active: false }] as const;
    const result = partition(items, "active");

    expect(result).toEqual([[items[0]], [items[1]]]);

    expectTypeOf(result).toEqualTypeOf<
      [(typeof items)[number][], (typeof items)[number][]]
    >();
  });

  test("passes nullish through and rejects strings", () => {
    expect(partition(null, Boolean)).toBeUndefined();
    expect(() => partition("ab" as never, Boolean)).toThrow(TypeError);

    expectTypeOf(partition([1] as Maybe<number[]>, Boolean)).toEqualTypeOf<
      [number[], number[]] | undefined
    >();
  });

  test("leaves holes out", () => {
    // eslint-disable-next-line no-sparse-arrays -- holes are the subject
    const sparse = [1, , 2, , 1];

    expect(partition(sparse, (item) => item === 1)).toEqual([[1, 1], [2]]);
  });
});
