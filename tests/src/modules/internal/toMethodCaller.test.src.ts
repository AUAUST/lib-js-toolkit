import { describe, expect, test, vi } from "vitest";

import { toMethodCaller } from "#modules/internal/utils/toMethodCaller.ts";

describe("toMethodCaller", () => {
  test("returns a callback as is, ignoring the arguments", () => {
    const map = vi.fn((value: string, index: number) => value + index);

    expect(toMethodCaller(map, ["ignored"])).toBe(map);
  });

  test("calls the method with the arguments", () => {
    expect(toMethodCaller("padStart", [3, "0"])("7", 0)).toBe("007");
    expect(toMethodCaller("trim")(" a ", 0)).toBe("a");
  });

  test("throws on anything else", () => {
    // @ts-expect-error: neither a function nor a property key
    expect(() => toMethodCaller(null)).toThrow(TypeError);
  });
});
