import { describe, expect, expectTypeOf, test } from "vitest";

import * as composer from "@auaust/toolkit/composer";
import { ownDescriptor } from "@auaust/toolkit/object";

describe("property", () => {
  test("preserves accessors and descriptor flags", () => {
    let stored = 1;

    const result = composer.compose(
      {},
      composer.property("value", {
        get() {
          return stored;
        },
        set(value: number) {
          stored = value;
        },
        enumerable: false,
      }),
    );

    result.value = 3;

    expect(result.value).toBe(3);
    expect(ownDescriptor(result, "value")?.enumerable).toBe(false);
    expectTypeOf(result).toEqualTypeOf<{ value: number }>();
  });

  test("infers readonly and writable data descriptors", () => {
    const result = composer.compose(
      {},
      composer.property("fixed", {
        value: "fixed",
      }),
      composer.property("mutable", {
        value: 1,
        writable: true,
      }),
    );

    expectTypeOf(result).toEqualTypeOf<{
      readonly fixed: "fixed";
      mutable: 1;
    }>();

    expect(ownDescriptor(result, "fixed")).toEqual({
      value: "fixed",
      writable: false,
      enumerable: true,
      configurable: true,
    });

    if (!false) {
      return;
    }

    // @ts-expect-error Data descriptors cannot contain accessors.
    composer.property("invalid", {
      value: 1,
      get: () => 1,
    });

    // @ts-expect-error Accessor descriptors cannot specify writability.
    composer.property("invalid", {
      writable: true,
      get: () => 1,
    });

    // @ts-expect-error Non-writable descriptors produce readonly properties.
    result.fixed = "fixed";
  });
});
