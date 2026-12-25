import { describe, expect, expectTypeOf, test } from "vitest";

import { awaitAllSettled } from "@auaust/toolkit/async";

describe("awaitAllSettled", () => {
  test("splits values from reasons, each in source order", async () => {
    const failure = new Error("a");

    const result = await awaitAllSettled([
      Promise.reject(failure),
      Promise.resolve(1),
      2,
      Promise.reject(undefined),
    ]);

    expect(result).toEqual([
      [1, 2],
      [failure, undefined],
    ]);

    expectTypeOf(result).toEqualTypeOf<
      [values: number[], reasons: unknown[]]
    >();
  });

  test("takes any iterable, and passes nullish through", async () => {
    await expect(awaitAllSettled(new Set(["a"]))).resolves.toEqual([["a"], []]);

    await expect(awaitAllSettled([])).resolves.toEqual([[], []]);

    await expect(awaitAllSettled(null)).resolves.toBeUndefined();
  });
});
