import { describe, expectTypeOf, test } from "vitest";

import { assertArray } from "@auaust/toolkit";
import { isArray } from "@auaust/toolkit/guard";

import { testAssertion } from "#tests/fixtures/assertions.ts";

describe("assertArray", () => {
  testAssertion(assertArray, isArray, "Expected an array");

  test("narrows unknown", () => {
    expectTypeOf((candidate: unknown) => {
      assertArray(candidate);

      return candidate;
    }).returns.toEqualTypeOf<any[]>();
  });

  test("narrows a union to its array members, keeping readonly", () => {
    expectTypeOf((candidate: readonly string[] | string) => {
      assertArray(candidate);

      return candidate;
    }).returns.toEqualTypeOf<readonly string[]>();
  });
});
