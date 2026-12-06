import { describe, expect, expectTypeOf, test } from "vitest";

import { toStringOrTag } from "@auaust/toolkit/string";

describe("toStringOrTag", () => {
  test.for([
    [null, "null"],
    [undefined, "undefined"],
    [5, "5"],
    ["text", "text"],
    [[1, [2]], "1,2"],
    [{}, "[object Object]"],
    [new Date(0), "0"],
    [{ toString: () => "hook" }, "hook"],
  ] as const)("converts %s with String after valueOf", ([input, expected]) => {
    expect(toStringOrTag(input)).toBe(expected);
  });

  test("gives the tag of an object without a conversion hook", () => {
    expect(toStringOrTag(Object.create(null))).toBe("[object Object]");

    expect(
      toStringOrTag(
        Object.assign(Object.create(null), { [Symbol.toStringTag]: "Custom" }),
      ),
    ).toBe("[object Custom]");
  });

  test("throws what a conversion hook throws", () => {
    const failure = new RangeError("hook");

    expect(() => {
      return toStringOrTag({
        toString() {
          throw failure;
        },
      });
    }).toThrow(failure);
  });

  test("returns a string", () => {
    expectTypeOf(toStringOrTag(1)).toEqualTypeOf<string>();
  });
});
