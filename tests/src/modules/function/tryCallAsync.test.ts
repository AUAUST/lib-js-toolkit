import { describe, expect, expectTypeOf, test } from "vitest";

import * as namespace from "@auaust/toolkit/function";
import { tryCallAsync } from "@auaust/toolkit/function";

describe("tryCallAsync", () => {
  test("resolves to the awaited result", async () => {
    const result = tryCallAsync((value: number) => {
      return Promise.resolve(value * 2);
    }, 2);

    expectTypeOf(result).toEqualTypeOf<Promise<number | undefined>>();

    await expect(result).resolves.toBe(4);
  });

  test("resolves to undefined on a rejection or a throw", async () => {
    await expect(
      tryCallAsync(() => Promise.reject(new Error("failure"))),
    ).resolves.toBeUndefined();

    await expect(
      tryCallAsync(() => {
        throw new Error("failure");
      }),
    ).resolves.toBeUndefined();
  });

  test("ignores its own receiver", async () => {
    function fn(this: unknown) {
      return this;
    }

    await expect(tryCallAsync.call({}, fn)).resolves.toBeUndefined();

    await expect({ invoke: tryCallAsync }.invoke(fn)).resolves.toBeUndefined();

    await expect(namespace.tryCallAsync(fn)).resolves.toBeUndefined();
  });
});
