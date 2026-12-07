import { describe, expect, expectTypeOf, test, vi } from "vitest";

import {
  memoize,
  type Memoized,
  type MemoizedOptions,
} from "@auaust/toolkit/function";

import { signature } from "#tests/fixtures/callbacks.ts";
import { describeCaching } from "#tests/testutils/describeCaching.ts";

describe("memoize", () => {
  describeCaching(memoize);

  test("names the returned function memoized", () => {
    expect(memoize((key: object) => key).name).toBe("memoized");
  });

  test("counts its entries in size", () => {
    const callback = vi.fn((value: number, _key?: string) => value);
    const fn = memoize(callback, (_value, key) => key);

    expect(fn.size).toBe(0);

    fn(1, "a");

    fn(2, "a");

    fn(3, "b");

    fn(4);

    expect(fn.size).toBe(2);
    expect(fn.delete("a")).toBe(true);
    expect(fn.size).toBe(1);

    fn.clear();

    expect(fn.size).toBe(0);
    expect(callback).toHaveBeenCalledTimes(3);
    expectTypeOf(fn.size).toEqualTypeOf<number>();
  });

  test("caches primitive keys without options", () => {
    const callback = vi.fn((key: string) => key.length);
    const fn = memoize(callback);

    fn("entry");

    fn("entry");

    expect(fn.has("entry")).toBe(true);
    expect(callback).toHaveBeenCalledOnce();
  });

  test("infers its key from the first argument or the key resolver", () => {
    const callback = vi.fn((input: { id: number }) => input.id);

    const options: MemoizedOptions<typeof callback, string> = {
      resolveKey: (input) => String(input.id),
    };

    expectTypeOf(memoize(signature)).toEqualTypeOf<
      Memoized<typeof signature, "entry">
    >();

    expectTypeOf(memoize(callback, options)).toEqualTypeOf<
      Memoized<typeof callback, string>
    >();
  });
});
