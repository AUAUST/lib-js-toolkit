import { describe, expect, expectTypeOf, test } from "vitest";

import { hasErrorCode } from "@auaust/toolkit/error";

const missing = Object.assign(new Error("missing"), { code: "ENOENT" });

describe("hasErrorCode", () => {
  test("accepts an error holding one of the codes", () => {
    expect(hasErrorCode(missing, "ENOENT")).toBe(true);
    expect(hasErrorCode(missing, "ENOTDIR", "ENOENT")).toBe(true);
    expect(hasErrorCode(missing, "ENOTDIR")).toBe(false);
    expect(hasErrorCode(missing)).toBe(false);
  });

  test("refuses an error without a code and a coded value that is no error", () => {
    expect(hasErrorCode(new Error("ENOENT"), "ENOENT")).toBe(false);
    expect(hasErrorCode({ code: "ENOENT" }, "ENOENT")).toBe(false);
    expect(hasErrorCode(null, "ENOENT")).toBe(false);
  });

  test("takes strings only", () => {
    const exited = Object.assign(new Error("exited"), { code: 1 });

    expect(hasErrorCode(exited, "1")).toBe(false);
    // @ts-expect-error -- a number is no code
    hasErrorCode(exited, 1);
  });

  test("narrows the code to those given", () => {
    const caught: unknown = missing;

    if (!hasErrorCode(caught, "ENOENT", "ENOTDIR")) {
      expect.unreachable();
    }

    expectTypeOf(caught).toExtend<Error>();
    expectTypeOf(caught.code).toEqualTypeOf<"ENOENT" | "ENOTDIR">();
  });
});
