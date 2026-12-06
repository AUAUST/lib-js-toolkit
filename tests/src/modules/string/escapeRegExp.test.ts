import { beforeAll, describe, expect, expectTypeOf, test, vi } from "vitest";

import type { escapeRegExp } from "@auaust/toolkit/string";

import { importWithout } from "#tests/testutils/importWithout.ts";

type EscapeRegExp = typeof escapeRegExp;

function testEscaping(load: () => EscapeRegExp): void {
  test("escapes a leading letter and syntax characters", () => {
    expect(load()("a.b*c")).toBe("\\x61\\.b\\*c");
  });

  test("escapes digits, punctuators, whitespace and lone surrogates", () => {
    expect(load()("1 =\u2028\uD800")).toBe("\\x31\\x20\\x3d\\u2028\\ud800");
  });

  test("passes nullish through as undefined", () => {
    expect(load()(null)).toBeUndefined();
    expect(load()(undefined)).toBeUndefined();
  });

  test("matches its input literally", () => {
    const escapeRegExp = load();
    const input = "a^$\\.*+?()[]{}|/\t\n\v\f\r,-=<>#&!%:;@~'`\"\u00a0\u2028\uD800é😀";

    expect(new RegExp(escapeRegExp(input), "u").test(input)).toBe(true);
    expect(new RegExp(escapeRegExp(input)).test(input)).toBe(true);
  });
}

describe("escapeRegExp", () => {
  describe("with RegExp.escape", () => {
    let escapeRegExp: EscapeRegExp;

    beforeAll(async () => {
      ({ escapeRegExp } = await import("@auaust/toolkit/string"));
    });

    testEscaping(() => escapeRegExp);

    test("types a string input as string and a nullable one as optional", () => {
      expectTypeOf(escapeRegExp("a")).toEqualTypeOf<string>();

      expectTypeOf(escapeRegExp("a" as string | null)).toEqualTypeOf<
        string | undefined
      >();
    });
  });

  describe("without RegExp.escape", () => {
    let escapeRegExp: EscapeRegExp;

    beforeAll(async () => {
      ({ escapeRegExp } = await importWithout(RegExp, "escape", async () => {
        return import("@auaust/toolkit/string");
      }));
    });

    test("never calls RegExp.escape", () => {
      const spy = vi.spyOn(RegExp, "escape");

      try {
        escapeRegExp("a.b");

        expect(spy).not.toHaveBeenCalled();
      } finally {
        spy.mockRestore();
      }
    });

    testEscaping(() => escapeRegExp);
  });
});
