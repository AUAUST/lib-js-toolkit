import { describe, expect, expectTypeOf, test, vi } from "vitest";

import { isNumber } from "@auaust/toolkit/guard";
import { partition } from "@auaust/toolkit/iterable";

describe("partition", () => {
  test("splits accepted values from the rest, narrowing both sides", () => {
    const result = partition(new Set<number | string>([1, "a", 2]), isNumber);

    expect(result).toEqual([[1, 2], ["a"]]);
    expectTypeOf(result).toEqualTypeOf<[number[], string[]]>();
  });

  test("passes each index and splits by a named member", () => {
    const predicate = vi.fn((_: number, index: number) => index > 0);
    const items = [{ active: true }, { active: false }];

    expect(partition([5, 6], predicate)).toEqual([[6], [5]]);
    expect(predicate).toHaveBeenNthCalledWith(2, 6, 1);
    expect(partition(items, "active")).toEqual([[items[0]], [items[1]]]);
  });

  test("passes nullish through and rejects invalid arguments", () => {
    expect(partition(null, Boolean)).toBeUndefined();
    expect(() => partition(42 as never, Boolean)).toThrow(TypeError);
    expect(() => partition([1], true as never)).toThrow(TypeError);
  });
});
