import { describe, expect, test } from "vitest";

import { toKeyer } from "#modules/internal/utils/toKeyer.ts";

describe("toKeyer", () => {
  test("keeps property keys and converts other results to strings", () => {
    const key = Symbol("key");

    expect(toKeyer("id")({ id: 1 }, 0)).toBe(1);
    expect(toKeyer("id")({ id: key }, 0)).toBe(key);
    expect(toKeyer("id")({ id: null }, 0)).toBe("null");
    expect(toKeyer((_value, index) => index)("a", 2)).toBe(2);
  });

  test("throws on anything else", () => {
    // @ts-expect-error: neither a function nor a property key
    expect(() => toKeyer({})).toThrow(TypeError);
  });
});
