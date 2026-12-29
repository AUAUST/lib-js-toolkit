import { describe, expect, expectTypeOf, test } from "vitest";

import { trim } from "@auaust/toolkit/string";

import { importWithout } from "#tests/helpers/importWithout.ts";

describe("trim", () => {
  test("trims whitespace or the given characters", () => {
    expect(trim("  a  ")).toBe("a");
    expect(trim("--a--", { chars: "-" })).toBe("a");
    expectTypeOf(trim("a")).toEqualTypeOf<string>();
    expect(trim(null)).toBeUndefined();
  });

  test("treats the characters literally", () => {
    expect(trim("a.", { chars: "." })).toBe("a");
    expect(trim("ab", { chars: "." })).toBe("ab");
    expect(trim("b", { chars: "a-c" })).toBe("b");
    expect(trim(String.raw`^]\👋a👋\]^`, String.raw`^]\👋`)).toBe("a");
  });

  test("treats the characters literally without RegExp.escape", async () => {
    const strings = await importWithout(RegExp, "escape", async () => {
      return import("@auaust/toolkit/string");
    });

    const chars = "^]-\\/,a0\n\uD800é😀";

    expect(strings.trim(`${chars}b.c${chars}`, chars)).toBe("b.c");
  });

  test("accepts the characters alone", () => {
    expect(trim("//a//", "/")).toBe("a");
    expect(trim("//a//", "/")).toBe(trim("//a//", { chars: "/" }));
  });

  test("keeps a run inside the string, however long", () => {
    const inner = `a${"-".repeat(100_000)}a`;

    expect(trim(`--${inner}--`, "-")).toBe(inner);
  });
});
