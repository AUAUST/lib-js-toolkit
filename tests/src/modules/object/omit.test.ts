import { describe, expect, expectTypeOf, test } from "vitest";

import { omit } from "@auaust/toolkit/object";

describe("omit", () => {
  test("copies the other keys into a new object, comparing numeric keys as property keys", () => {
    const target = {
      1: "a",
      b: 2,
    } as const;

    const result = omit(target, 1);

    expectTypeOf(result).toEqualTypeOf<{ b: 2 }>();

    expect(result).toEqual({
      b: 2,
    });

    expect(target).toEqual({
      1: "a",
      b: 2,
    });
  });

  test("keeps symbol keys and returns a copy without keys", () => {
    const key = Symbol("key");

    const target = {
      [key]: true,
    };

    const result = omit(target);

    expect(result).not.toBe(target);
    expect(result[key]).toBe(true);
  });

  test("keeps an own `__proto__` key without changing the prototype", () => {
    const source = JSON.parse('{"__proto__":{"a":1}}');
    const result = omit(source, "a");

    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
    expect(Object.entries(result)).toEqual([["__proto__", { a: 1 }]]);
  });
});
