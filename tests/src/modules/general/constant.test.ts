import { describe, expect, expectTypeOf, test } from "vitest";

import { constant } from "@auaust/toolkit";

import { createValues } from "#tests/fixtures/values.ts";

describe("constant", () => {
  test.for(createValues())("preserves identity for %s", (input) => {
    const result = constant(input, "ignored")();

    expect(result).toBe(input);
    expectTypeOf(result).toEqualTypeOf<typeof input>();
  });

  test("supports omitted arguments and literals", () => {
    expect(constant()()).toBeUndefined();
    expectTypeOf(constant("literal")()).toEqualTypeOf<"literal">();
  });
});
