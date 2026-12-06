import { describe, expect, expectTypeOf, test } from "vitest";

import { matches, not } from "@auaust/toolkit/predicate";

describe("matches", () => {
  test("tests strings anywhere and rejects other candidates", () => {
    const matched = matches(/a/);
    const candidate: unknown = "ba";

    expect(matched.name).toBe("matched");
    expect(matched("b")).toBe(false);
    expect(matches(/1/)(1)).toBe(false);
    expect(not(matches(/a/))("b")).toBe(true);

    if (matched(candidate)) {
      expectTypeOf(candidate).toBeString();
    }

    expect(matched(candidate)).toBe(true);
  });

  test.each([/a/g, /a/y])(
    "keeps the result and lastIndex of %s across calls",
    (pattern) => {
      pattern.lastIndex = 1;

      const matched = matches(pattern);

      expect(matched("a")).toBe(true);
      expect(matched("a")).toBe(true);
      expect(matched("ba")).toBe(!pattern.sticky);
      expect(pattern.lastIndex).toBe(1);
    },
  );
});
