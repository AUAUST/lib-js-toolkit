import { describe, expect, test } from "vitest";

import { toMembership } from "#modules/internal/utils/toMembership.ts";

describe("toMembership", () => {
  test("reads an iterable once by SameValueZero", () => {
    const isMember = toMembership([1, NaN].values());

    expect([1, NaN, NaN, 2].map((value) => isMember(value))).toEqual([
      true,
      true,
      true,
      false,
    ]);
  });

  test("reads a set-like through its has", () => {
    const isMember = toMembership({ has: (value) => value === "a" });

    expect(isMember("a")).toBe(true);
    expect(isMember("b")).toBe(false);
  });

  test("throws on anything else", () => {
    // @ts-expect-error: neither iterable nor set-like
    expect(() => toMembership({})).toThrow(TypeError);
  });
});
