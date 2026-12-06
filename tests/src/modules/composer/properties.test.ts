import { describe, expect, expectTypeOf, test } from "vitest";

import * as composer from "@auaust/toolkit/composer";
import { create, ownDescriptor, proto } from "@auaust/toolkit/object";

describe("properties", () => {
  test("infers data and accessor descriptors independently", () => {
    let stored = 1;

    const result = composer.compose(
      {},
      composer.properties({
        fixed: {
          value: "fixed",
        },
        mutable: {
          value: 1,
          writable: true,
        },
        doubled: {
          get() {
            return stored * 2;
          },
        },
        stored: {
          get() {
            return stored;
          },
          set(value: number) {
            stored = value;
          },
        },
      }),
    );

    result.stored = 3;

    expect(result.doubled).toBe(6);

    expectTypeOf(result).toEqualTypeOf<{
      readonly fixed: "fixed";
      mutable: 1;
      readonly doubled: number;
      stored: number;
    }>();

    if (!false) {
      return;
    }

    // @ts-expect-error Non-writable descriptors produce readonly properties.
    result.fixed = "fixed";
    // @ts-expect-error Getter-only descriptors produce readonly properties.
    result.doubled = 1;

    composer.properties({
      // @ts-expect-error Data descriptors cannot contain accessors.
      invalid: {
        value: 1,
        get: () => 1,
      },
    });
  });

  test("preserves symbol keys and descriptor flags", () => {
    const token = Symbol("token");

    const result = composer.compose(
      {},
      composer.properties({
        [token]: {
          value: true,
          enumerable: false,
          configurable: false,
          writable: true,
        },
      }),
    );

    expect(ownDescriptor(result, token)).toEqual({
      value: true,
      writable: true,
      enumerable: false,
      configurable: false,
    });

    expectTypeOf(result).toEqualTypeOf<{ [token]: true }>();
  });

  test("defines descriptor maps on the supplied target", () => {
    const base = {
      kept: false,
    };

    const result = composer.compose(
      base,
      composer.properties({
        value: {
          get() {
            return "last" as const;
          },
        },
      }),
    );

    expect(result).toBe(base);
    expect(result.value).toBe("last");

    expectTypeOf(result).toEqualTypeOf<{
      kept: boolean;
      readonly value: "last";
    }>();
  });

  test("accepts an empty descriptor map", () => {
    const result = composer.compose(create<{}>(null), composer.properties({}));

    expect(proto(result)).toBeNull();
    expect(result).toEqual({});
    expectTypeOf(result).toEqualTypeOf<{}>();
  });
});
