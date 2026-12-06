import { describe, expect, expectTypeOf, test, vi } from "vitest";

import * as namespace from "@auaust/toolkit/function";
import { call } from "@auaust/toolkit/function";
import { callable, type Callable } from "@auaust/toolkit/protocol";

describe("call", () => {
  test("executes the given callback", () => {
    expect(call(() => 42)).toBe(42);
  });

  test("forwards the arguments to the callback", () => {
    expect(call((a: number, b: number) => a + b, 1, 2)).toBe(3);
  });

  test("throws a TypeError if the input is not callable", () => {
    // @ts-expect-error
    expect(() => call(42)).toThrow(TypeError);
  });

  test("ignores its own receiver", () => {
    function fn(this: unknown) {
      return this;
    }

    expect(call(fn)).toBeUndefined();
    expect(call.call({}, fn)).toBeUndefined();
    expect(call.call(call, fn)).toBeUndefined();
  });

  test("supports the `Callable` protocol", () => {
    const object = {
      [callable]() {
        return this;
      },
    };

    expect(call(object)).toBe(object);
    expect(call.call(1, object)).toBe(object);
  });

  test("a function that also implements `Callable` uses the `Callable` protocol first", () => {
    const fn = vi.fn(function (this: any) {
      return 1;
    } as (() => any) & Callable);

    expect(fn()).toBe(1);
    expect(call(fn)).toBe(1);
    expect(fn).toHaveBeenCalledTimes(2);

    fn[callable] = function () {
      return this;
    };

    expect(fn()).toBe(1);
    expect(call(fn)).toBe(fn);
    expect(fn).toHaveBeenCalledTimes(3);
  });

  test("provides the correct this context at all times with `Callable`", () => {
    const object = {
      other: 2,
      get value() {
        return this.other * 2;
      },
      method() {
        return this.value * 2;
      },
      get [callable]() {
        return this.method;
      },
    };

    expect(call(object)).toBe(8);
  });

  test("preserves argument and return types through native call and apply", () => {
    const input = {
      [callable](value: number, suffix: string) {
        return `${value}${suffix}`;
      },
    };

    expectTypeOf(call(input, 1, "!")).toEqualTypeOf<string>();
    expectTypeOf(call.call(null, input, 1, "!")).toEqualTypeOf<string>();
    expectTypeOf(call.apply(null, [input, 1, "!"])).toEqualTypeOf<string>();
    expectTypeOf(call.call(null, (n: number) => n, 1)).toEqualTypeOf<number>();

    if (!false) {
      return;
    }

    // @ts-expect-error Missing required argument.
    call.call(null, input, 1);
    // @ts-expect-error Incorrect argument type.
    call.call(null, input, "1", "!");
    // @ts-expect-error Incorrect argument type through native apply.
    call.apply(null, [input, false, "!"]);
  });

  test("ignores a method-style or namespace receiver", () => {
    function fn(this: unknown) {
      return this;
    }

    const holder = {
      invoke: call,
    };

    expect(holder.invoke(fn)).toBeUndefined();

    const input = {
      [callable](this: unknown) {
        return this;
      },
    };

    expect(holder.invoke(input)).toBe(input);
    expect(namespace.call(fn)).toBeUndefined();
  });
});
