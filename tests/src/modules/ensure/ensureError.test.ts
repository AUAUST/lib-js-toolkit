import { describe, expectTypeOf, test } from "vitest";

import { ensureError } from "@auaust/toolkit";
import { isError } from "@auaust/toolkit/guard";

import { testEnsure } from "#tests/fixtures/assertions.ts";

describe("ensureError", () => {
  testEnsure(ensureError, isError, "Expected an error");

  test("types unknown as the guarded type", () => {
    expectTypeOf(ensureError<unknown>).returns.toEqualTypeOf<Error>();
  });
});
