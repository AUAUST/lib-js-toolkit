import { describe, expect, expectTypeOf, test } from "vitest";

import * as namespace from "@auaust/toolkit/function";
import { tryCall } from "@auaust/toolkit/function";
import { callable } from "@auaust/toolkit/protocol";

describe("tryCall", () => {
  test("returns the result, or undefined when fn throws", () => {
    const result = tryCall((a: number, b: number) => a + b, 2, 3);

    expectTypeOf(result).toEqualTypeOf<number | undefined>();
    expect(result).toBe(5);

    expect(
      tryCall(() => {
        throw new Error("failure");
      }),
    ).toBeUndefined();
  });

  test("ignores its own receiver", () => {
    function fn(this: unknown) {
      return this;
    }

    const counter = {
      value: 2,
      [callable]() {
        return this.value;
      },
    };

    expect(tryCall.call({}, fn)).toBeUndefined();
    expect({ invoke: tryCall }.invoke(fn)).toBeUndefined();
    expect(namespace.tryCall(fn)).toBeUndefined();
    expect(tryCall.call({ value: 3 }, counter)).toBe(2);
  });
});
