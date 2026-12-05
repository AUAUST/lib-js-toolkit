import { describe, expectTypeOf, test } from "vitest";

import { ensureFunction } from "@auaust/toolkit";
import { isFunction } from "@auaust/toolkit/guard";
import type { UnknownFn } from "@auaust/toolkit/types";

import { testEnsure } from "#tests/fixtures/assertions.ts";

describe("ensureFunction", () => {
  testEnsure(ensureFunction, isFunction, "Expected a function");

  test("types unknown as the guarded type", () => {
    expectTypeOf(ensureFunction<unknown>).returns.toEqualTypeOf<UnknownFn>();
  });
});
