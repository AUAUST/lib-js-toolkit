import { describe, expect, expectTypeOf, test } from "vitest";

import { toError } from "@auaust/toolkit/error";

import { createHostileObjects } from "#tests/fixtures/objects.ts";
import { importWithout } from "#tests/helpers/importWithout.ts";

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

  test("wraps other values with the message toMessage gives them", () => {
    const input = { message: "own" };
    const error = toError(input);

    expect(error.message).toBe("own");
    expect(error.cause).toBe(input);
    expect(toError({ code: 1 }).message).toBe("[object Object]");
    expect(toError(undefined).message).toBe("undefined");
  });

  describe("without Error.isError", () => {
    test("wraps an object whose every read throws", async () => {
      const errors = await importWithout(Error, "isError", async () => {
        return import("@auaust/toolkit/error");
      });

      for (const [, input] of createHostileObjects()) {
        const error = errors.toError(input);

        expect(error.message).toBe("[object Object]");
        expect(error.cause === input).toBe(true);
      }
    });
  });

  test("types every result as Error, an error-shaped object type included", () => {
    expectTypeOf(toError(new TypeError("x"))).toEqualTypeOf<Error>();

    expectTypeOf(
      toError({ name: "Error", message: "x" }),
    ).toEqualTypeOf<Error>();
  });
});
