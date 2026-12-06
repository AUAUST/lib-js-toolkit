import { describe, expect, expectTypeOf, test } from "vitest";

import { isArray } from "@auaust/toolkit/guard";

import { createValues, type FixtureValue } from "#tests/fixtures/values.ts";

describe("isArray", () => {
  test("is Array.isArray itself", () => {
    expect(isArray).toBe(Array.isArray);
  });

  test.for(createValues())(
    "classifies case %# (%s) and narrows its type",
    (value) => {
      const input: unknown = value;
      const expected = Array.isArray(input);

      expect(isArray(input)).toBe(expected);

      expectTypeOf(createValues().filter(isArray)).toEqualTypeOf<
        (Extract<FixtureValue, readonly unknown[]> | any[])[]
      >();

      if (isArray(input)) {
        expectTypeOf(input).toEqualTypeOf<any[]>();
      }
    },
  );

  test("narrows a union to its array members, keeping readonly", () => {
    const narrow = (candidate: readonly string[] | string) => {
      return isArray(candidate) ? [candidate] : candidate;
    };

    expect(narrow(["a"])).toEqual([["a"]]);
    expect(narrow("a")).toBe("a");

    expectTypeOf(narrow).returns.toEqualTypeOf<
      (readonly string[])[] | string
    >();
  });
});
