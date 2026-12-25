import { describe, expect, expectTypeOf, test } from "vitest";

import { isNotNull } from "@auaust/toolkit/when";

describe("isNotNull", () => {
  test("maps a candidate only when it is not null", () => {
    const candidate = "a" as string | null | undefined;

    const result = isNotNull(candidate, (value) => {
      expectTypeOf(value).toEqualTypeOf<string | undefined>();

      return { value };
    });

    expect(result).toEqual({ value: "a" });
    expect(isNotNull(undefined, true)).toBe(true);
    expect(isNotNull(null, true)).toBeUndefined();

    expectTypeOf(result).toEqualTypeOf<
      { value: string | undefined } | undefined
    >();
  });
});
