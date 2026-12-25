import { describe, expect, expectTypeOf, test } from "vitest";

import { isNotUndefined } from "@auaust/toolkit/when";

describe("isNotUndefined", () => {
  test("maps a candidate only when it is not undefined", () => {
    const candidate = "a" as string | null | undefined;

    const result = isNotUndefined(candidate, (value) => {
      expectTypeOf(value).toEqualTypeOf<string | null>();

      return { value };
    });

    expect(result).toEqual({ value: "a" });
    expect(isNotUndefined(null, true)).toBe(true);
    expect(isNotUndefined(undefined, true)).toBeUndefined();
    expectTypeOf(result).toEqualTypeOf<{ value: string | null } | undefined>();
  });
});
