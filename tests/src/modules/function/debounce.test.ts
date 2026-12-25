import {
  afterEach,
  beforeEach,
  describe,
  expect,
  expectTypeOf,
  test,
  vi,
} from "vitest";

import { debounce } from "@auaust/toolkit/function";
import { keys } from "@auaust/toolkit/object";
import { callable } from "@auaust/toolkit/protocol";

describe("debounce", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => vi.useRealTimers());

  test("names the returned function debounced", () => {
    expect(debounce(() => 1, 10).name).toBe("debounced");
  });

  test("runs a call made from inside the callback with its own arguments", () => {
    const calls: unknown[] = [];

    const fn = debounce((value: string) => {
      calls.push(value);

      if (value === "first") {
        fn("second");
      }
    }, 10);

    fn("first");
    vi.advanceTimersByTime(10);
    vi.advanceTimersByTime(10);

    expect(calls).toStrictEqual(["first", "second"]);
  });

  test.for([[], [1], [1, 2, 3]])(
    "coalesces calls using the last arguments %s",
    (args) => {
      const callback = vi.fn();
      const fn = debounce(callback, 10);

      expect(fn(...args)).toBe(false);
      expect(fn(...args)).toBe(true);
      expect(fn("latest")).toBe(true);
      expect(callback).not.toHaveBeenCalled();

      vi.advanceTimersByTime(9);

      expect(callback).not.toHaveBeenCalled();

      vi.advanceTimersByTime(1);

      expect(callback).toHaveBeenCalledExactlyOnceWith("latest");
      expect(fn(...args)).toBe(false);
      expect(fn(...args)).toBe(true);

      vi.advanceTimersByTime(10);

      expect(callback).toHaveBeenCalledTimes(2);
      expect(callback).toHaveBeenLastCalledWith(...args);
    },
  );

  test("preserves function receivers", () => {
    const context = {
      value: 42,
    };

    const callback = vi.fn(function (this: typeof context) {
      return this.value;
    });

    const fn = debounce(callback, 10);

    fn.call(context);

    fn.call(context);

    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(10);

    expect(callback).toHaveBeenCalledOnce();
    expect(callback.mock.results[0].value).toBe(42);
  });

  test("retains callable methods and forwards arguments and receivers", () => {
    const calls: unknown[] = [];

    const callback = {
      factor: 2,
      [callable](count: number, suffix?: string) {
        calls.push([this.factor * count, suffix]);
      },
    };

    const fn = debounce(callback, 10);

    const context = {
      factor: 3,
    };

    callback[callable] = () => {
      throw new Error("retained method expected");
    };

    expectTypeOf(fn).parameter(0).toEqualTypeOf<number>();
    expectTypeOf(fn).parameter(1).toEqualTypeOf<string | undefined>();

    fn.call(context, 4, "!");

    expect(fn.flush()).toBe(true);

    fn.immediate.call(undefined, 5);

    expect(calls).toEqual([
      [12, "!"],
      [10, undefined],
    ]);
  });

  test("rejects a delay that is not a number or is negative", () => {
    expect(() => debounce(vi.fn(), Number.NaN)).toThrow(TypeError);
    expect(() => debounce(vi.fn(), -1)).toThrow(RangeError);
  });

  test("rejects a delay above the timer maximum", () => {
    const callback = vi.fn();
    const fn = debounce(callback, 2 ** 31 - 1);

    fn();
    vi.advanceTimersByTime(2 ** 31 - 2);

    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);

    expect(callback).toHaveBeenCalledOnce();
    expect(() => debounce(callback, 2 ** 31)).toThrow(RangeError);
    expect(() => debounce(callback, Infinity)).toThrow(RangeError);
  });

  test("accepts a zero delay", () => {
    const callback = vi.fn();
    const fn = debounce(callback, 0);

    fn(1);
    vi.advanceTimersByTime(0);

    expect(callback).toHaveBeenCalledExactlyOnceWith(1);
  });

  test("defines its members non-enumerable, as class members", () => {
    expect(keys(debounce(() => 1, 0))).toEqual([]);
  });
});
