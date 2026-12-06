import { describe, expect, expectTypeOf, test } from "vitest";

import { toError } from "@auaust/toolkit/error";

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

  test("converts other values with toString", () => {
    const input = { name: "Error", message: "x" };
    const error = toError(input);

    expect(error.message).toBe("[object Object]");
    expect(error.cause).toBe(input);
    expect(toError(undefined).message).toBe("undefined");
    expect(toError([1, [2]]).message).toBe("1,2");
  });

  test("never throws on a value without a conversion hook", () => {
    const input = Object.create(null) as object;
    const error = toError(input);

    expect(error.message).toBe("[object Object]");
    expect(error.cause).toBe(input);
  });

  test("throws what a conversion hook throws", () => {
    const failure = new RangeError("hook");

    expect(() => {
      return toError({
        toString() {
          throw failure;
        },
      });
    }).toThrow(failure);
  });

  test("types every result as Error, an error-shaped object type included", () => {
    expectTypeOf(toError(new TypeError("x"))).toEqualTypeOf<Error>();

    expectTypeOf(
      toError({ name: "Error", message: "x" }),
    ).toEqualTypeOf<Error>();
  });
});
