import { describe, expect, test } from "vitest";

import { diamondBy } from "@auaust/toolkit";
import { defineCallable } from "@auaust/toolkit/function";

describe("diamondBy", () => {
  test("compares by property", () => {
    expect(diamondBy({ a: 1 }, { a: 2 }, "a")).toBe(-1);
    expect(diamondBy({ a: 1 }, { a: 2 }, "a", { reverse: true })).toBe(1);
  });

  test("compares by callback", () => {
    expect(diamondBy("ab", "a", (value) => value.length)).toBe(1);
  });

  test("throws on an invalid key", () => {
    // @ts-expect-error: neither a function nor a property key
    expect(() => diamondBy({ a: 1 }, { a: 2 }, {})).toThrow(TypeError);
  });

  test("accepts a callable object", () => {
    const length = defineCallable({}, (value: string) => value.length);

    expect(diamondBy("ab", "a", length)).toBe(1);
  });
});
