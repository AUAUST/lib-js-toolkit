import { describe, expect, test, vi } from "vitest";

import { toMethodCaller } from "#modules/internal/utils/toMethodCaller.ts";
import { callable } from "#modules/protocol/symbols";

describe("toMethodCaller", () => {
  test("returns a callback as is, ignoring the arguments", () => {
    const map = vi.fn((value: string, index: number) => value + index);

    expect(toMethodCaller(map, ["ignored"])).toBe(map);
  });

  test("calls the method with the arguments", () => {
    expect(toMethodCaller("padStart", [3, "0"])("7", 0)).toBe("007");
    expect(toMethodCaller("trim")(" a ", 0)).toBe("a");
  });

  test("calls a callable member on the value", () => {
    const member = {
      [callable](this: unknown, suffix: string) {
        return [this, suffix];
      },
    };

    const holder = { member };

    expect(toMethodCaller("member", ["a"])(holder, 0)).toEqual([holder, "a"]);
  });

  test("throws for a value lacking the method", () => {
    const callPad = toMethodCaller("pad");

    expect(() => callPad("a", 0)).toThrow(new TypeError("pad is not a method"));
  });

  test("throws on anything else", () => {
    // @ts-expect-error: neither a function nor a property key
    expect(() => toMethodCaller(null)).toThrow(TypeError);
  });
});
