import { describe, expect, expectTypeOf, test } from "vitest";

import { assign, deepFreeze, freeze, isFrozen } from "@auaust/toolkit/object";
import type { DeepReadonly } from "@auaust/toolkit/types";

describe("deepFreeze", () => {
  test("freezes every level and returns its argument", () => {
    const inner = { b: 2 };
    const list = [1, inner];
    const value = { a: list };

    const result = deepFreeze(value);

    expectTypeOf(result).toEqualTypeOf<DeepReadonly<typeof value>>();
    expect(result).toBe(value);
    expect(isFrozen(value)).toBe(true);
    expect(isFrozen(list)).toBe(true);
    expect(isFrozen(inner)).toBe(true);
  });

  test("follows symbol keys and functions", () => {
    const key = Symbol("key");
    const inner = {};
    const fn = assign(() => {}, { inner });

    deepFreeze({ [key]: fn });

    expect(isFrozen(fn)).toBe(true);
    expect(isFrozen(inner)).toBe(true);
  });

  test("holds on cycles", () => {
    const value: Record<string, unknown> = {};

    value.self = value;

    expect(deepFreeze(value)).toBe(value);
    expect(isFrozen(value)).toBe(true);
  });

  test("enters objects already frozen", () => {
    const inner = {};

    deepFreeze(freeze({ a: inner }));

    expect(isFrozen(inner)).toBe(true);
  });

  test("never invokes accessors", () => {
    const value = {
      get a(): never {
        throw new Error("invoked");
      },
    };

    expect(deepFreeze(value)).toBe(value);
    expect(isFrozen(value)).toBe(true);
  });

  test("never enters internal slots", () => {
    const held = {};
    const map = new Map([[1, held]]);

    deepFreeze({ m: map });

    expect(isFrozen(map)).toBe(true);
    expect(isFrozen(held)).toBe(false);
  });

  test("lets freeze's errors through", () => {
    expect(() => deepFreeze({ t: new Uint8Array(1) })).toThrow(TypeError);
  });

  test("returns primitives unchanged", () => {
    const result = deepFreeze(1);

    expectTypeOf(result).toEqualTypeOf<number>();
    expect(result).toBe(1);
  });
});
