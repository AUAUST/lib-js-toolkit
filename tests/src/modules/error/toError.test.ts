import { describe, expect, expectTypeOf, test } from "vitest";

import { toError } from "@auaust/toolkit/error";
import { inspect } from "@auaust/toolkit/string";

describe("toError", () => {
  test("returns errors unchanged", () => {
    const error = new TypeError("x");

    expect(toError(error)).toBe(error);
  });

  test("wraps a thrown string, keeping it as cause", () => {
    const error = toError("boom");

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("boom");
    expect(error.cause).toBe("boom");
  });

  test("inspects other values, never calling their conversion hooks", () => {
    const input = {
      code: 1,
      toString() {
        throw new RangeError("hook");
      },
    };

    const error = toError(input);

    expect(error.message).toBe(inspect(input));
    expect(error.cause).toBe(input);
    expect(toError(undefined).message).toBe("undefined");
  });

  test("types every result as Error, an error-shaped object type included", () => {
    expectTypeOf(toError(new TypeError("x"))).toEqualTypeOf<Error>();

    expectTypeOf(
      toError({ name: "Error", message: "x" }),
    ).toEqualTypeOf<Error>();
  });
});
