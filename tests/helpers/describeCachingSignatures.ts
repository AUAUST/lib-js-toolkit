/* eslint-disable engrenage/no-invalid-void-type */

import { expect, expectTypeOf, test } from "vitest";

import { keys } from "@auaust/toolkit/object";
import { callable } from "@auaust/toolkit/protocol";
import type { cache, CachedOptions } from "@auaust/toolkit/function";

import {
  contextual,
  genericIdentity,
  overloaded,
  signature,
} from "#tests/fixtures/callbacks.ts";

function describeReceivers(
  helper: typeof cache,
  options: Pick<CachedOptions, "cachePrimitives">,
): void {
  test("ignores caller receivers and retains callable holders", () => {
    const receivers: unknown[] = [];

    function callback(this: unknown, key: number) {
      receivers.push(this);

      return key * 2;
    }

    const holder = {
      value: 5,
      [callable](key: number) {
        return this.value * key;
      },
    };

    const fn = helper(callback, options);
    const bound = helper(holder, options);

    const context = {
      value: 99,
      fn,
    };

    expect(context.fn(3)).toBe(6);
    expect(Reflect.apply(fn, context, [4])).toBe(8);
    expect(fn(3)).toBe(6);
    expect(receivers).toEqual([callback, callback]);

    holder[callable] = () => {
      throw new Error("retained method expected");
    };

    expect(bound(2)).toBe(10);
    expect(bound.call(undefined, 3)).toBe(15);
    expect(Reflect.apply(bound, context, [4])).toBe(20);

    holder.value = 10;

    expect(bound(2)).toBe(10);
    expect(bound(5)).toBe(50);
    expectTypeOf(bound).thisParameter.toEqualTypeOf<unknown>();
    expectTypeOf(bound).parameters.toEqualTypeOf<[key: number]>();
    expectTypeOf(bound).returns.toEqualTypeOf<number>();
  });

  test("rejects required function receivers and receiver overrides", () => {
    function rejected(): void {
      const fn = helper((key: number) => key, options);

      const holder = {
        value: 5,
        [callable]() {
          return this.value;
        },
      };

      const bound = helper(holder, options);

      const context = {
        value: 0,
      };

      // @ts-expect-error Function callbacks cannot require a receiver.
      helper(contextual);
      // @ts-expect-error Function key resolvers cannot require a receiver.
      helper((key: number) => key, contextual);

      helper((key: number) => key, {
        // @ts-expect-error Options key resolvers cannot require a receiver.
        resolveKey: contextual,
      });

      // @ts-expect-error Cached receivers cannot be overridden.
      fn.call(context, 1);
      // @ts-expect-error Key resolver receivers cannot be overridden.
      fn.keyFor.call(context, 1);
      // @ts-expect-error Callable holder receivers cannot be overridden.
      bound.call(context);
    }

    expectTypeOf(rejected).toBeFunction();
  });
}

function describeSignatures(
  helper: typeof cache,
  options: Pick<CachedOptions, "cachePrimitives">,
): void {
  test("preserves full signatures, generics, and overloads", () => {
    const fn = helper(signature, options);
    const generic = helper(genericIdentity, options);
    const overload = helper(overloaded, options);

    expect(fn("entry", 2, "?")).toBe("!entry:2?");
    expect(fn.call(undefined, "entry")).toBe("!entry:2?");

    expectTypeOf(fn).parameters.toEqualTypeOf<
      [key: "entry", count?: number | undefined, ...suffixes: string[]]
    >();

    expectTypeOf(fn).thisParameter.toEqualTypeOf<void>();
    expectTypeOf(fn).returns.toEqualTypeOf<string>();
    expectTypeOf(fn.has).parameter(0).toEqualTypeOf<"entry">();
    expectTypeOf(fn.value).returns.toEqualTypeOf<string | undefined>();
    expectTypeOf(generic("literal" as const)).toEqualTypeOf<"literal">();
    expectTypeOf(overload("entry")).toEqualTypeOf<string>();
    expectTypeOf(overload(1)).toEqualTypeOf<number>();
  });

  test("preserves callable arguments and types", () => {
    const callback = {
      [callable](key: string, count?: number, ...suffixes: string[]) {
        return {
          key,
          count,
          suffixes,
        };
      },
    };

    const fn = helper(callback, options);
    const result = fn("entry", 2, "a", "b");

    expect(result).toEqual({
      key: "entry",
      count: 2,
      suffixes: ["a", "b"],
    });

    expect(fn("entry")).toBe(result);
    expect(fn.value("entry")).toBe(result);

    expectTypeOf(result).toEqualTypeOf<{
      key: string;
      count: number | undefined;
      suffixes: string[];
    }>();
  });

  test("preserves nullary and optional argument lists", () => {
    const nullary = helper(function () {
      return {
        argumentCount: arguments.length,
      };
    }, options);

    const optional = helper((key?: "entry") => key, options);

    const holder = {
      value: 5,
      [callable]() {
        return this.value;
      },
    };

    const bound = helper(holder, options);

    const owner = {
      fn: bound,
    };

    expect(nullary().argumentCount).toBe(0);
    expect(nullary.has(undefined)).toBe(true);
    expect(bound()).toBe(5);
    expect(owner.fn()).toBe(5);

    expect(
      Reflect.apply(
        bound,
        {
          value: 0,
        },
        [],
      ),
    ).toBe(5);

    expect(optional()).toBeUndefined();
    expect(optional("entry")).toBe("entry");
    expectTypeOf(nullary.keyFor).returns.toEqualTypeOf<undefined>();
    expectTypeOf(nullary.has).parameter(0).toEqualTypeOf<undefined>();

    expectTypeOf(optional.has)
      .parameter(0)
      .toEqualTypeOf<"entry" | undefined>();

    expectTypeOf(optional.keyFor).returns.toEqualTypeOf<"entry" | undefined>();
  });

  test("defines its members non-enumerable, as class members", () => {
    expect(keys(helper((value: number) => value, options))).toEqual([]);
  });
}

/**
 * Registers the signature and receiver tests every caching helper passes.
 */
export function describeCachingSignatures(
  helper: typeof cache,
  options: Pick<CachedOptions, "cachePrimitives">,
): void {
  describeReceivers(helper, options);
  describeSignatures(helper, options);
}
