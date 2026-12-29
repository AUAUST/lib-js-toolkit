import { describe, expect, expectTypeOf, test } from "vitest";

import { addIfAbsent } from "@auaust/toolkit/setlike";

describe("addIfAbsent", () => {
  test("adds a new value to a Set and refuses a held one, NaN included", () => {
    const set = new Set([1, NaN]);
    const added = addIfAbsent(set, 2);

    expect(added).toBe(true);
    expect(addIfAbsent(set, 2)).toBe(false);
    expect(addIfAbsent(set, NaN)).toBe(false);
    expect([...set]).toEqual([1, NaN, 2]);
    expectTypeOf(added).toEqualTypeOf<boolean>();
  });

  test("adds an object to a WeakSet once", () => {
    const set = new WeakSet();
    const value = {};

    expect(addIfAbsent(set, value)).toBe(true);
    expect(addIfAbsent(set, value)).toBe(false);
    expect(set.has(value)).toBe(true);
  });

  test("rejects a value the set cannot hold", () => {
    // @ts-expect-error -- a set of numbers holds no string
    addIfAbsent(new Set<number>(), "a");
  });
});
