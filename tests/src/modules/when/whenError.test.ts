import { describe, expect, expectTypeOf, test } from "vitest";

import { whenError } from "@auaust/toolkit";

describe("whenError", () => {
  test("resolves the branch the guard selects", () => {
    expect(whenError(new Error("x"), true, false)).toBe(true);
    expect(whenError("x", true, false)).toBe(false);
  });

  test("narrows the branch types as the guard does", () => {
    const candidate = "x" as string | TypeError;

    whenError(
      candidate,
      (value) => expectTypeOf(value).toEqualTypeOf<TypeError>(),
      (value) => expectTypeOf(value).toEqualTypeOf<string>(),
    );
  });
});
