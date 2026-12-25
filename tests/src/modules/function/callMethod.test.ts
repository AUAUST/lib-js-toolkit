import { describe, expect, expectTypeOf, test } from "vitest";

import { callMethod } from "@auaust/toolkit/function";
import { callable } from "@auaust/toolkit/protocol";
import type { MethodParameters } from "@auaust/toolkit/types";

import { createKeyedCollections } from "#tests/fixtures/values.ts";

describe("callMethod", () => {
  test("calls a callable object with the target as receiver", () => {
    const target = { factor: 3 };

    const method = {
      [callable](this: { factor: number }, value: number) {
        return this.factor * value;
      },
    };

    const result = callMethod(target, method, 2);

    expect(result).toBe(6);
    expectTypeOf(result).toEqualTypeOf<number>();
  });

  test.for(createKeyedCollections())("accepts native target %s", (target) => {
    const result = callMethod(target, "get", "key");

    expect(result).toBe(target.get("key"));
    expectTypeOf(result).toEqualTypeOf<string | null | undefined>();
  });

  test("calls a named method with its target as receiver", () => {
    const target = {
      value: 2,
      add(amount: number, suffix: string) {
        this.value += amount;

        return `${this.value}${suffix}`;
      },
    };

    const result = callMethod(target, "add", 3, "!");

    expect(result).toBe("5!");
    expect(target.value).toBe(5);
    expectTypeOf(result).toEqualTypeOf<string>();
  });

  test("calls a named callable member with its target as receiver", () => {
    const target = {
      factor: 3,
      scale: {
        [callable](this: { factor: number }, value: number, unit: string) {
          return `${this.factor * value}${unit}`;
        },
      },
    };

    const result = callMethod(target, "scale", 2, "px");

    expect(result).toBe("6px");
    expectTypeOf(result).toEqualTypeOf<string>();

    expectTypeOf<MethodParameters<typeof target, "scale">>().toEqualTypeOf<
      readonly [value: number, unit: string]
    >();

    // @ts-expect-error Incorrect argument type.
    callMethod(target, "scale", "2", "px");
  });

  test("types the receiver of supplied functions and infers their signatures", () => {
    const target = {
      value: 2,
    };

    function fn(this: typeof target, amount: number) {
      return this.value + amount;
    }

    const result = callMethod(target, fn, 3);

    expect(result).toBe(5);
    expectTypeOf(result).toEqualTypeOf<number>();

    const contextual = callMethod(target, function () {
      expectTypeOf(this).toEqualTypeOf<typeof target>();

      return this.value;
    });

    expect(contextual).toBe(2);
    expectTypeOf(contextual).toEqualTypeOf<number>();
    expect(callMethod(target, (n: number) => n * 2, 2)).toBe(4);
  });

  test("supports symbol and numeric names, optional arguments, and rest arguments", () => {
    const symbol = Symbol("method");

    const target = {
      value: 2,
      [symbol]() {
        return this.value;
      },
      0(prefix = "value", ...values: number[]) {
        return `${prefix}: ${this.value + values.reduce((a, b) => a + b, 0)}`;
      },
    };

    expect(callMethod(target, symbol)).toBe(2);
    expect(callMethod(target, 0)).toBe("value: 2");
    expect(callMethod(target, 0, "sum", 3, 4)).toBe("sum: 9");
  });

  test("resolves inherited methods and getters using the target", () => {
    class Target {
      value = 7;
      method() {
        return this.value;
      }
      get action() {
        expect(this).toBe(target);

        return this.method;
      }
    }

    const target = new Target();

    expect(callMethod(target, "method")).toBe(7);
    expect(callMethod(target, "action")).toBe(7);
  });

  test("uses the explicit target even when the helper is invoked as a method", () => {
    const target = {
      value: 7,
      method() {
        return this;
      },
    };

    const other = {
      value: 99,
      invoke: callMethod,
    };

    expect(other.invoke(target, "method")).toBe(target);
  });

  test("propagates exceptions from the invoked method", () => {
    const error = new Error("method failed");

    const target = {
      fail() {
        throw error;
      },
    };

    expect(() => {
      return callMethod(target, "fail");
    }).toThrow(error);
  });

  test("rejects missing and non-function members", () => {
    const target = {
      value: 2,
    };

    expect(() => {
      // @ts-expect-error A data property is not a method.

      return callMethod(target, "value");
    }).toThrow(TypeError);

    expect(() => {
      // @ts-expect-error The method does not exist.

      return callMethod(target, "missing");
    }).toThrow(TypeError);
  });

  test("rejects incorrect arguments and incompatible receiver types", () => {
    if (!false) {
      return;
    }

    const target = {
      value: 2,
      add(amount: number) {
        return this.value + amount;
      },
      incompatible(this: { other: string }) {
        return this.other;
      },
    };

    function fn(this: typeof target, amount: number) {
      return this.value + amount;
    }

    function incompatible(this: { other: string }) {
      return this.other;
    }

    // @ts-expect-error Required argument is missing.
    callMethod(target, "add");
    // @ts-expect-error Incorrect named-method argument type.
    callMethod(target, "add", "3");
    // @ts-expect-error Too many arguments.
    callMethod(target, "add", 1, 2);
    // @ts-expect-error Incorrect supplied-function argument type.
    callMethod(target, fn, "3");
    // @ts-expect-error The target does not satisfy the function receiver.
    callMethod(target, incompatible);
  });
});
