import { describe, expect, expectTypeOf, test } from "vitest";

import { StateError } from "@auaust/toolkit/errors";
import { insert } from "@auaust/toolkit/setlike";

describe("insert", () => {
  test("adds a new value and returns the set", () => {
    const set = new Set<number>();
    const result = insert(set, 1);

    expect(result).toBe(set);
    expect(set.has(1)).toBe(true);
    expectTypeOf(result).toEqualTypeOf<Set<number>>();
  });

  test("throws a StateError naming a value already present, NaN included", () => {
    expect(() => insert(new Set([NaN]), NaN)).toThrow(
      new StateError('Value "NaN" is already in the set.'),
    );
  });

  test("names a taken object without a prototype", () => {
    const key = Object.create(null);

    expect(() => insert(new Set([key]), key)).toThrow(StateError);
  });
});
