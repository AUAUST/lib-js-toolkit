import { runInNewContext } from "node:vm";

import { beforeAll, describe, expect, expectTypeOf, test } from "vitest";

import type { isError } from "@auaust/toolkit/error";

import { createFunctions, primitiveValues } from "#tests/fixtures/values.ts";
import { importWithout } from "#tests/testutils/importWithout.ts";

type IsError = typeof isError;

function createErrors(): unknown[] {
  class CustomError extends Error {}

  return [
    new Error("x"),
    new TypeError("x"),
    new AggregateError([], "x"),
    new CustomError("x"),
    runInNewContext("new RangeError('x')"),
  ];
}

function testRecognition(load: () => IsError): void {
  test.for(createErrors())("recognizes native errors: %s", (input) => {
    expect(load()(input)).toBe(true);
  });

  test.for([
    ...primitiveValues,
    ...createFunctions(),
    {},
    {
      name: "Error",
      message: "x",
    },
    {
      name: "Error",
      message: "x",
      stack: "",
    },
  ])("rejects values that are not errors: %s", (input) => {
    expect(load()(input)).toBe(false);
  });
}

describe("isError", () => {
  describe("with Error.isError", () => {
    let isError: IsError;

    beforeAll(async () => {
      ({ isError } = await import("@auaust/toolkit/error"));
    });

    test("is Error.isError itself", () => {
      expect(isError).toBe(Error.isError);
    });

    testRecognition(() => isError);

    test("narrows on both branches", () => {
      const candidate = new TypeError("x") as string | TypeError;

      if (isError(candidate)) {
        expectTypeOf(candidate).toEqualTypeOf<TypeError>();
      } else {
        expectTypeOf(candidate).toEqualTypeOf<string>();
      }

      const unknownCandidate: unknown = new Error("x");

      if (isError(unknownCandidate)) {
        expectTypeOf(unknownCandidate).toEqualTypeOf<Error>();
      }
    });
  });

  describe("without Error.isError", () => {
    let isError: IsError;

    beforeAll(async () => {
      ({ isError } = await importWithout(Error, "isError", async () => {
        return import("@auaust/toolkit/error");
      }));
    });

    test("falls back to a function of its own", () => {
      expect(isError).not.toBe(Error.isError);
    });

    testRecognition(() => isError);
  });
});
