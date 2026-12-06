import { describe, expectTypeOf, test } from "vitest";

import { ensureArray } from "@auaust/toolkit";
import { isArray } from "@auaust/toolkit/guard";

import { testEnsure } from "#tests/fixtures/assertions.ts";

describe("ensureArray", () => {
  testEnsure(ensureArray, isArray, "Expected an array");

  test("types unknown as the guarded type", () => {
    expectTypeOf(ensureArray<unknown>).returns.toEqualTypeOf<any[]>();
  });

  test("types a union as its array members, keeping readonly", () => {
    expectTypeOf(ensureArray<readonly string[] | string>).returns.toEqualTypeOf<
      readonly string[]
    >();
  });
});
