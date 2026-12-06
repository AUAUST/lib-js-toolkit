import { describe, expect, expectTypeOf, test } from "vitest";

import * as toolkit from "@auaust/toolkit";
import { ensureNotNullish } from "@auaust/toolkit";
import * as entry from "@auaust/toolkit/ensure";
import { isNotNullish } from "@auaust/toolkit/guard";

import { testEnsure } from "#tests/fixtures/assertions.ts";

describe("ensureNotNullish", () => {
  testEnsure(
    ensureNotNullish,
    isNotNullish,
    "Expected a value that is not null or undefined",
  );

  test("removes the excluded members of a union", () => {
    expectTypeOf(
      ensureNotNullish<"a" | null | undefined>,
    ).returns.toEqualTypeOf<"a">();
  });

  test("returns a non-nullable type", () => {
    const value = "a" as string | undefined;

    expectTypeOf(ensureNotNullish(value)).toEqualTypeOf<string>();
  });

  test("is exported as defined from the root and the ensure entry", () => {
    expect(toolkit.defined).toBe(ensureNotNullish);
    expect(entry.defined).toBe(ensureNotNullish);

    expect(() => toolkit.defined(undefined)).toThrow(
      "Expected a value that is not null or undefined, received undefined",
    );
  });
});
