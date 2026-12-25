import { describe, expect, expectTypeOf, test } from "vitest";

import { isNotNullish } from "@auaust/toolkit/when";

describe("isNotNullish", () => {
  test("maps a candidate only when it is not nullish", () => {
    const candidate = "a" as string | null | undefined;

    const result = isNotNullish(candidate, (value) => {
      expectTypeOf(value).toEqualTypeOf<string>();

      return { value };
    });

    expect(result).toEqual({ value: "a" });
    expect(isNotNullish("a", true)).toBe(true);
    expect(isNotNullish(null, true)).toBeUndefined();
    expectTypeOf(result).toEqualTypeOf<{ value: string } | undefined>();
  });
});
