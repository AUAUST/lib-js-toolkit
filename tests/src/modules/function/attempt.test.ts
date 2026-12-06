import { describe, expect, expectTypeOf, test, vi } from "vitest";

import * as namespace from "@auaust/toolkit/function";
import { attempt, type AttemptResult } from "@auaust/toolkit/function";
import { callable } from "@auaust/toolkit/protocol";

describe("attempt", () => {
  test("returns the result of a successful function call", () => {
    const fn = vi.fn((x: number, y: number) => x + y);
    const { success, result, error } = attempt(fn, 2, 3);

    expect(success).toBe(true);
    expect(result).toBe(5);
    expect(error).toBeUndefined();
    expect(fn).toHaveBeenCalledWith(2, 3);
  });

  test("returns the error of a failed function call", () => {
    const fn = vi.fn(() => {
      throw new Error("Test Error");
    });

    const { success, result, error } = attempt(fn);

    expect(success).toBe(false);
    expect(result).toBeUndefined();
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toBe("Test Error");
    expect(fn).toHaveBeenCalled();
  });

  test("infers invocation arguments and preserves synchronous results", () => {
    function callback(first: "entry", count = 1, ...values: number[]) {
      return first.length + count + values.length;
    }

    const attempted = attempt(callback, "entry", 2, 3);

    const promised = attempt(() => {
      return Promise.resolve("entry" as const);
    });

    expectTypeOf(attempted).toEqualTypeOf<AttemptResult<number>>();
    expectTypeOf(promised).toEqualTypeOf<AttemptResult<Promise<"entry">>>();
    expect(attempted.result).toBe(8);

    if (false) {
      // @ts-expect-error The first callback argument is required.
      attempt(callback);
    }
  });

  test("invokes callable objects with themselves and full arguments", () => {
    const callback = {
      factor: 2,
      [callable](count: number, ...extra: number[]) {
        return this.factor * count + extra.length;
      },
    };

    const result = attempt(callback, 4, 9);

    expectTypeOf(result.result).toEqualTypeOf<number | undefined>();
    expect(result.result).toBe(9);
  });

  test("ignores its own receiver", () => {
    function fn(this: unknown) {
      return this;
    }

    expect(attempt.call({}, fn).result).toBeUndefined();
    expect({ invoke: attempt }.invoke(fn).result).toBeUndefined();
    expect(namespace.attempt(fn).result).toBeUndefined();
  });

  test("captures errors thrown by callable objects", () => {
    const error = new Error("failure");

    const result = attempt({
      [callable]() {
        throw error;
      },
    });

    expect(result).toEqual({
      success: false,
      result: undefined,
      error,
    });
  });
});
