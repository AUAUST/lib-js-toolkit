import { describe, expect, expectTypeOf, test } from "vitest";

import { hasOwn } from "@auaust/toolkit/object";

describe("hasOwn", () => {
  test("narrows unknown objects and excludes inherited properties", () => {
    const target: unknown = {
      value: undefined,
    };

    if (hasOwn(target, "value")) {
      expectTypeOf(target.value).toBeUnknown();
      expect(target.value).toBeUndefined();
    } else {
      throw new Error("Expected the own property to be present");
    }

    expect(hasOwn).toBe(Object.hasOwn);
    expect(hasOwn({}, "toString")).toBe(false);

    expect(() => {
      return hasOwn(null, "value");
    }).toThrow(TypeError);
  });

  test("narrows declared properties to their own value type", () => {
    const optional: { a?: number } = { a: 1 };
    const nullable: { a: number | undefined } = { a: undefined };
    const record: Readonly<Record<string, boolean>> = { flag: true };
    const [key = ""] = ["flag"];

    if (hasOwn(optional, "a")) {
      expectTypeOf(optional.a).toEqualTypeOf<number>();
    }

    if (hasOwn(nullable, "a")) {
      expectTypeOf(nullable.a).toEqualTypeOf<number | undefined>();
    }

    expect(hasOwn(record, key)).toBe(true);

    if (!hasOwn(record, key)) {
      return;
    }

    expectTypeOf(key).toBeString();
    expectTypeOf(record[key]).toEqualTypeOf<boolean>();
  });
});
