import { describe, expect, expectTypeOf, test } from "vitest";

import { applyMethod } from "@auaust/toolkit/function";
import { callable } from "@auaust/toolkit/protocol";

import { createKeyedCollections } from "#tests/fixtures/values.ts";

describe("applyMethod", () => {
  test("calls a callable object with the target as receiver", () => {
    const target = { factor: 3 };

    const method = {
      [callable](this: { factor: number }, value: number) {
        return this.factor * value;
      },
    };

    const result = applyMethod(target, method, [2]);

    expect(result).toBe(6);
    expectTypeOf(result).toEqualTypeOf<number>();
  });

  test.for(createKeyedCollections())("accepts native target %s", (target) => {
    const result = applyMethod(target, "get", ["key"]);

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

    const args = [3, "!"] as const;
    const result = applyMethod(target, "add", args);

    expect(result).toBe("5!");
    expect(target.value).toBe(5);
    expectTypeOf(result).toEqualTypeOf<string>();
  });

  test("types the receiver of supplied functions and infers their signatures", () => {
    const target = {
      value: 2,
    };

    function fn(this: typeof target, amount: number) {
      return this.value + amount;
    }

    const result = applyMethod(target, fn, [3]);

    expect(result).toBe(5);
    expectTypeOf(result).toEqualTypeOf<number>();

    const contextual = applyMethod(
      target,
      function () {
        expectTypeOf(this).toEqualTypeOf<typeof target>();

        return this.value;
      },
      [],
    );

    expect(contextual).toBe(2);
    expectTypeOf(contextual).toEqualTypeOf<number>();
    expect(applyMethod(target, (n: number) => n * 2, [2])).toBe(4);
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

    expect(applyMethod(target, symbol, [])).toBe(2);
    expect(applyMethod(target, 0, [])).toBe("value: 2");
    expect(applyMethod(target, 0, ["sum", 3, 4])).toBe("sum: 9");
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

    expect(applyMethod(target, "method", [])).toBe(7);
    expect(applyMethod(target, "action", [])).toBe(7);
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
      invoke: applyMethod,
    };

    expect(other.invoke(target, "method", [])).toBe(target);
  });

  test("propagates exceptions from the invoked method", () => {
    const error = new Error("method failed");

    const target = {
      fail() {
        throw error;
      },
    };

    expect(() => {
      return applyMethod(target, "fail");
    }).toThrow(error);
  });

  test("rejects missing and non-function members", () => {
    const target = {
      value: 2,
    };

    expect(() => {
      // @ts-expect-error A data property is not a method.

      return applyMethod(target, "value", []);
    }).toThrow(TypeError);

    expect(() => {
      // @ts-expect-error The method does not exist.

      return applyMethod(target, "missing", []);
    }).toThrow(TypeError);
  });

  test("rejects incorrect arguments and incompatible receiver types", () => {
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

    if (!false) {
      return;
    }

    // @ts-expect-error Required argument is missing.
    applyMethod(target, "add", []);
    // @ts-expect-error Incorrect named-method argument type.
    applyMethod(target, "add", ["3"]);
    // @ts-expect-error Too many arguments.
    applyMethod(target, "add", [1, 2]);
    // @ts-expect-error Incorrect supplied-function argument type.
    applyMethod(target, fn, ["3"]);
    // @ts-expect-error The target does not satisfy the function receiver.
    applyMethod(target, incompatible, []);
  });
});
