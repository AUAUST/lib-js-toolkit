import { describe, expectTypeOf, test } from "vitest";

import { assertError } from "@auaust/toolkit";
import { isError } from "@auaust/toolkit/guard";

import { testAssertion } from "#tests/fixtures/assertions.ts";

describe("assertError", () => {
  testAssertion(assertError, isError, "Expected an error");

  test("narrows unknown", () => {
    expectTypeOf((candidate: unknown) => {
      assertError(candidate);

      return candidate;
    }).returns.toEqualTypeOf<Error>();
  });
});
