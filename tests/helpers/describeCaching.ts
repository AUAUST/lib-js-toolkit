/* eslint-disable engrenage/no-invalid-void-type */

import { expect, expectTypeOf, test, vi } from "vitest";

import { callable } from "@auaust/toolkit/protocol";
import type { cache, CachedOptions } from "@auaust/toolkit/function";

import { createSpies } from "#tests/fixtures/callbacks.ts";
import {
  createFunctions,
  createObjects,
  createValues,
  primitiveValues,
} from "#tests/fixtures/values.ts";
import { describeCachingSignatures } from "#tests/helpers/describeCachingSignatures.ts";

function describeEntries(
  helper: typeof cache,
  options: Pick<CachedOptions, "cachePrimitives">,
): void {
  test.for([...createObjects(), ...createFunctions()])(
    "manages object key %s by identity",
    (key) => {
      const { freshObject: callback } = createSpies();
      const fn = helper(callback, options);

      expect(fn.keyFor(key)).toBe(key);
      expect(fn.has(key)).toBe(false);
      expect(fn.value(key)).toBeUndefined();
      expect(fn.delete(key)).toBe(false);
      expect(callback).not.toHaveBeenCalled();

      const result = fn(key);

      expect(fn(key)).toBe(result);
      expect(fn.value(key)).toBe(result);
      expect(fn.has(key)).toBe(true);
      expect(fn({})).not.toBe(result);
      expect(fn.delete(key)).toBe(true);
      expect(fn.delete(key)).toBe(false);
      expect(fn.has(key)).toBe(false);
      expect(fn.value(key)).toBeUndefined();
      expect(fn(key)).not.toBe(result);
      expect(callback).toHaveBeenCalledTimes(3);
      expectTypeOf(result).toEqualTypeOf<{}>();
    },
  );

  test.for(createValues())(
    "caches result %s without copying or coercion",
    (result) => {
      const callback = vi.fn((_key: string) => result);
      const fn = helper(callback, options);

      expect(fn("a")).toBe(result);
      expect(fn("a")).toBe(result);
      expect(fn.value("a")).toBe(result);
      expect(fn.has("a")).toBe(true);
      expect(callback).toHaveBeenCalledOnce();
      expectTypeOf(fn).returns.toEqualTypeOf<typeof result>();
    },
  );

  test.each(["nextString", "freshObject", "sameObject"] as const)(
    "clears %s results and permits reuse",
    (behavior) => {
      const callback = createSpies()[behavior];
      const fn = helper(callback, options);
      const keys = [{}, () => {}, "a"];
      const results = keys.map((key) => fn(key));

      expect(fn(keys[0])).toBe(results[0]);
      expect(results[0] === results[1]).toBe(behavior === "sameObject");

      fn.clear();

      for (const [index, key] of keys.entries()) {
        expect(fn.has(key)).toBe(false);
        expect(fn.value(key)).toBeUndefined();
        expect(fn(key) === results[index]).toBe(behavior === "sameObject");
        expect(fn(key)).toBe(fn.value(key));
      }

      expect(callback).toHaveBeenCalledTimes(6);
    },
  );
}

function describeKeyResolution(
  helper: typeof cache,
  options: Pick<CachedOptions, "cachePrimitives">,
): void {
  test.each([false, true])(
    "resolves keys from all arguments in options form %s",
    (optionsForm) => {
      const callback = vi.fn((input: { id: number }, suffix?: string) => {
        return {
          input,
          suffix,
        };
      });

      const resolveKey = vi.fn((input: { id: number }, suffix?: string) => {
        return JSON.stringify([input.id, suffix]);
      });

      const fn = optionsForm
        ? helper(callback, {
            ...options,
            resolveKey,
          })
        : helper(callback, resolveKey);

      const input = {
        id: 1,
      };

      const key = JSON.stringify([1, "a"]);

      expect(fn.keyFor(input, "a")).toBe(key);
      expect(callback).not.toHaveBeenCalled();
      expect(fn.value(key)).toBeUndefined();

      const result = fn(input, "a");

      expect(
        fn(
          {
            id: 1,
          },
          "a",
        ),
      ).toBe(result);

      expect(fn(input, "b")).not.toBe(result);
      expect(fn.value(key)).toBe(result);
      expect(fn.has(key)).toBe(true);
      expect(fn.delete(key)).toBe(true);
      expect(fn.has(key)).toBe(false);
      expect(resolveKey).toHaveBeenCalledTimes(4);
      expect(resolveKey).toHaveBeenNthCalledWith(1, input, "a");
      expect(callback).toHaveBeenNthCalledWith(1, input, "a");
      expect(callback).toHaveBeenCalledTimes(2);

      expectTypeOf(fn).parameters.toEqualTypeOf<
        [input: { id: number }, suffix?: string | undefined]
      >();

      expectTypeOf(fn.keyFor).returns.toEqualTypeOf<string>();
      expectTypeOf(fn.has).parameter(0).toEqualTypeOf<string>();
    },
  );

  test.for([...primitiveValues, ...createObjects(), ...createFunctions()])(
    "uses resolved key %s from a later argument",
    (key) => {
      const callback = vi.fn((value: number, _key: typeof key) => value);
      const fn = helper(callback, (_value, key) => key);

      expect(fn.keyFor(1, key)).toBe(key);
      expect(callback).not.toHaveBeenCalled();
      expect(fn(1, key)).toBe(1);
      expect(fn(2, key)).toBe(key === undefined ? 2 : 1);
      expect(fn.has(key)).toBe(key !== undefined);
      expect(fn.value(key)).toBe(key === undefined ? undefined : 1);
      expect(fn.delete(key)).toBe(key !== undefined);
      expect(callback).toHaveBeenCalledTimes(key === undefined ? 2 : 1);
      expectTypeOf(fn.has).parameter(0).toEqualTypeOf<typeof key>();
    },
  );

  test("bypasses undefined resolved keys while caching undefined results", () => {
    const callback = vi.fn((_value: number, _key?: "entry") => {});
    const fn = helper(callback, (_value, key) => key);

    fn(1);

    fn(1);

    expect(fn.has(undefined)).toBe(false);
    expect(fn.delete(undefined)).toBe(false);
    expect(callback).toHaveBeenCalledTimes(2);

    fn(1, "entry");

    fn(2, "entry");

    expect(fn.has("entry")).toBe(true);
    expect(fn.value("entry")).toBeUndefined();
    expect(callback).toHaveBeenCalledTimes(3);
    expectTypeOf(fn.keyFor).returns.toEqualTypeOf<"entry" | undefined>();
  });
}

function describeHolders(
  helper: typeof cache,
  options: Pick<CachedOptions, "cachePrimitives">,
): void {
  test.each([false, true])(
    "retains separate callable holders in options form %s",
    (optionsForm) => {
      const callback = {
        factor: 2,
        [callable](id: number) {
          return this.factor * id;
        },
      };

      const resolver = {
        prefix: "key:",
        [callable](id: number) {
          return this.prefix + id;
        },
      };

      const fn = optionsForm
        ? helper(callback, {
            ...options,
            resolveKey: resolver,
          })
        : helper(callback, resolver);

      const context = {
        factor: 99,
        prefix: "wrong:",
      };

      resolver[callable] = () => {
        throw new Error("retained resolver expected");
      };

      callback[callable] = () => {
        throw new Error("retained callback expected");
      };

      expect(Reflect.apply(fn.keyFor, context, [2])).toBe("key:2");
      expect(Reflect.apply(fn, context, [2])).toBe(4);
      expect(fn.value(fn.keyFor(2))).toBe(4);
      expect(fn.has("wrong:2")).toBe(false);

      callback.factor = 3;

      resolver.prefix = "new:";

      expect(fn(2)).toBe(6);
      expect(fn.value("key:2")).toBe(4);

      fn.clear();

      expect(fn.keyFor(2)).toBe("new:2");
      expect(fn(2)).toBe(6);
      expectTypeOf(fn.keyFor).thisParameter.toEqualTypeOf<void>();
      expectTypeOf(fn.keyFor).returns.toEqualTypeOf<string>();
      expectTypeOf(fn.call).parameter(0).toEqualTypeOf<undefined>();
    },
  );

  test("propagates failures without caching or evaluating values after key errors", () => {
    const failure = new Error("failure");

    const callback = vi.fn((_key: unknown) => {
      throw failure;
    });

    const fn = helper(callback, options);

    for (const key of [{}, "entry"]) {
      expect(() => fn(key)).toThrow(failure);
      expect(() => fn(key)).toThrow(failure);
      expect(fn.has(key)).toBe(false);
    }

    expect(callback).toHaveBeenCalledTimes(4);

    const keyed = helper(callback, () => {
      throw failure;
    });

    expect(() => keyed.keyFor(1)).toThrow(failure);
    expect(() => keyed(1)).toThrow(failure);
    expect(callback).toHaveBeenCalledTimes(4);
  });
}

/**
 * Registers the tests every caching helper passes, in the current `describe`.
 * `options` are merged into each call so that every key is stored.
 */
export function describeCaching(
  helper: typeof cache,
  options: Pick<CachedOptions, "cachePrimitives"> = {},
): void {
  describeEntries(helper, options);
  describeKeyResolution(helper, options);
  describeHolders(helper, options);
  describeCachingSignatures(helper, options);
}
