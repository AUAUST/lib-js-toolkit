import { describe, expect, expectTypeOf, test, vi } from "vitest";

import { cache, type Cached } from "@auaust/toolkit/function";

import { createSpies, signature } from "#tests/fixtures/callbacks.ts";
import { primitiveValues } from "#tests/fixtures/values.ts";
import { describeCaching } from "#tests/helpers/describeCaching.ts";

describe("cache", () => {
  describeCaching(cache, {
    cachePrimitives: true,
  });

  test("names the returned function cached", () => {
    expect(cache((key: object) => key).name).toBe("cached");
  });

  test.for(primitiveValues)(
    "caches primitive key %s unless disabled",
    (key) => {
      for (const cachePrimitives of [false, true]) {
        const { freshObject: callback } = createSpies();

        const fn = cache(callback, {
          cachePrimitives,
        });

        const result = fn(key);

        expect(fn(key) === result).toBe(cachePrimitives);
        expect(fn.has(key)).toBe(cachePrimitives);
        expect(fn.value(key)).toBe(cachePrimitives ? result : undefined);
        expect(fn.delete(key)).toBe(cachePrimitives);
        expect(fn.has(key)).toBe(false);
        expect(callback).toHaveBeenCalledTimes(cachePrimitives ? 1 : 2);
      }
    },
  );

  test("keeps object keys when primitive caching is disabled", () => {
    const { freshObject: callback } = createSpies();

    const fn = cache(callback, {
      cachePrimitives: false,
    });

    const key = {};
    const result = fn(key);

    expect(fn(key)).toBe(result);
    expect(fn.has(key)).toBe(true);

    fn.clear();

    expect(fn.has(key)).toBe(false);
    expect(fn(key)).not.toBe(result);
    expect(callback).toHaveBeenCalledTimes(2);
  });

  test.each([undefined, false, true])(
    "respects options cachePrimitives %s",
    (cachePrimitives) => {
      const { freshObject: callback } = createSpies();

      const fn = cache(callback, {
        resolveKey: String,
        cachePrimitives,
      });

      const first = fn(1);
      const cached = cachePrimitives ?? true;

      expect(fn(1) === first).toBe(cached);
      expect(fn.has("1")).toBe(cached);
      expect(fn.value("1")).toBe(cached ? first : undefined);
      expect(callback).toHaveBeenCalledTimes(cached ? 1 : 2);
      expectTypeOf(fn.has).parameter(0).toEqualTypeOf<string>();
    },
  );

  test("infers its key from the first argument or the key resolver", () => {
    const callback = vi.fn((input: { id: number }) => input.id);

    expectTypeOf(cache(signature)).toEqualTypeOf<
      Cached<typeof signature, "entry">
    >();

    expectTypeOf(cache(callback, (input) => String(input.id))).toEqualTypeOf<
      Cached<typeof callback, string>
    >();
  });
});
