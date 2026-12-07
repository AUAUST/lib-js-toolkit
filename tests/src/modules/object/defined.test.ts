import { describe, expect, expectTypeOf, test } from "vitest";

import { defined } from "@auaust/toolkit/object";

describe("defined", () => {
  test("drops undefined values only, keeping null and other falsy values", () => {
    const key = Symbol("key");

    const source = {
      a: 1,
      b: undefined,
      c: null,
      d: 0,
      e: "",
      f: false,
      [key]: undefined,
    };

    const result = defined(source);

    expect(result).toEqual({
      a: 1,
      c: null,
      d: 0,
      e: "",
      f: false,
    });

    expect(Reflect.ownKeys(result)).toEqual(["a", "c", "d", "e", "f"]);
    expect(result).not.toBe(source);
    expect(Object.hasOwn(source, "b")).toBe(true);
  });

  test("keeps symbol keys and an own __proto__ key as a key", () => {
    const key = Symbol("key");

    const source = JSON.parse('{"__proto__": 1}') as Record<
      PropertyKey,
      number
    >;

    source[key] = 2;

    const result = defined(source);

    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
    expect(Object.hasOwn(result, "__proto__")).toBe(true);
    expect(result[key]).toBe(2);
  });

  test("makes keys that may be undefined optional and removes undefined-only keys", () => {
    const input = {} as {
      name: string;
      description: string | undefined;
      default: unknown;
      fallback: string | null;
      label?: string;
      unset: undefined;
    };

    expectTypeOf(
      defined({
        name: input.name,
        description: input.description,
        default: input.default,
        fallback: input.fallback,
        unset: input.unset,
      }),
    ).toEqualTypeOf<{
      name: string;
      fallback: string | null;
      description?: string;
      default?: unknown;
    }>();

    expectTypeOf(defined(input)).toEqualTypeOf<{
      name: string;
      fallback: string | null;
      description?: string;
      default?: unknown;
      label?: string;
    }>();
  });

  test("types a spread whose override may be undefined", () => {
    const child = {} as { text: string; bold?: boolean };
    const bold = false as boolean;

    const result = defined({ ...child, bold: bold || child.bold || undefined });

    expectTypeOf(result).toEqualTypeOf<{ text: string; bold?: true }>();
  });
});
