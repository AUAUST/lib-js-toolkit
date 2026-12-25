import { describe, expect, expectTypeOf, test } from "vitest";

import { ReadonlyError } from "@auaust/toolkit/errors";
import { readonly } from "@auaust/toolkit/object";

import { createValues } from "#tests/fixtures/values.ts";

describe("readonly", () => {
  test.each([
    (target: object) => {
      return Reflect.set(target, "value", 2);
    },
    (target: object) => {
      return Reflect.deleteProperty(target, "value");
    },
    (target: object) => {
      return Object.defineProperty(target, "value", {
        value: 2,
      });
    },
    (target: object) => {
      return Object.preventExtensions(target);
    },
    (target: object) => {
      return Object.setPrototypeOf(target, null);
    },
  ])("rejects mutation %s", (mutate) => {
    const original = {
      value: 1,
    };

    const read = readonly(original);

    expect(() => mutate(read)).toThrow(ReadonlyError);
    expect(original.value).toBe(1);
    expectTypeOf(read).toEqualTypeOf<Readonly<typeof original>>();

    original.value = 3;

    expect(read.value).toBe(3);
  });

  test("reuses proxies and already readonly values", () => {
    const original = {};
    const read = readonly(original);

    expect(read).not.toBe(original);
    expect(readonly(original)).toBe(read);
    expect(readonly(read)).toBe(read);
    expect(readonly(readonly(read))).toBe(read);
  });

  test("preserves readonly tuples and rejects array mutations", () => {
    const read = readonly([1, 2, 3] as const);

    expectTypeOf(read).toEqualTypeOf<readonly [1, 2, 3]>();
    // @ts-expect-error Readonly array indices cannot be assigned.
    expect(() => void (read[0] = 4)).toThrow(ReadonlyError);
    // @ts-expect-error Readonly arrays cannot be extended.
    expect(() => void read.push(4)).toThrow(ReadonlyError);
    // @ts-expect-error Readonly arrays cannot be shortened.
    expect(() => void read.pop()).toThrow(ReadonlyError);
  });

  test("rejects writes to an object without a prototype", () => {
    const read: Record<string, unknown> = readonly(Object.create(null));

    expect(() => void (read["name"] = 1)).toThrow(ReadonlyError);
  });

  describe("isReadonly", () => {
    test("recognizes the proxy of a frozen object without adding members to it", () => {
      const read = readonly(Object.freeze({ name: "frozen" }));

      expect(readonly.isReadonly(read)).toBe(true);
      expect(readonly(read)).toBe(read);
      expect(Reflect.ownKeys(read)).toEqual(["name"]);
    });

    test.for(createValues())(
      "recognizes only toolkit proxies for %s",
      (input) => {
        expect(readonly.isReadonly(input)).toBe(false);
        expectTypeOf(readonly.isReadonly(input)).toEqualTypeOf<boolean>();

        if (
          input !== null &&
          (typeof input === "object" || typeof input === "function")
        ) {
          expect(readonly.isReadonly(readonly(input))).toBe(true);
        }
      },
    );
  });
});
