import { describe, expect, expectTypeOf, test } from "vitest";

import { isBoolean } from "@auaust/toolkit/guard";

import { createValues } from "#tests/fixtures/values.ts";

describe("isBoolean", () => {
  test.for(createValues())(
    "classifies case %# (%s) and narrows its type",
    (value) => {
      const input: unknown = value;
      const expected = typeof input === "boolean";

      expect(isBoolean(input)).toBe(expected);
      expectTypeOf(createValues().filter(isBoolean)).toEqualTypeOf<boolean[]>();

      if (isBoolean(input)) {
        expectTypeOf(input).toEqualTypeOf<boolean>();
      }
    },
  );
});
