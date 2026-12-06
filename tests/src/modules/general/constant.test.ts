import { describe, expect, expectTypeOf, test } from "vitest";

import { constant } from "@auaust/toolkit";
import * as general from "@auaust/toolkit/general";
import { freeze, isFrozen } from "@auaust/toolkit/object";

describe("constant", () => {
  test("is exported by the general entry", () => {
    expect(general.constant).toBe(constant);
  });

  test("freezes arrays and plain objects in place, keeping literals", () => {
    const inner = { b: "b" };
    const list = [1, inner];
    const value = { a: list, [Symbol.for("key")]: Object.create(null) };

    const result = constant({ a: 1, list: [true] });

    expectTypeOf(result).toEqualTypeOf<{
      readonly a: 1;
      readonly list: readonly [true];
    }>();

    expect(constant(value)).toBe(value);
    expect(isFrozen(value)).toBe(true);
    expect(isFrozen(list)).toBe(true);
    expect(isFrozen(inner)).toBe(true);
    expect(isFrozen(value[Symbol.for("key")])).toBe(true);
  });

  test("returns primitives as they are", () => {
    expect(constant("a")).toBe("a");
    expectTypeOf(constant("a")).toEqualTypeOf<"a">();
  });

  test("rejects an unfrozen object of another kind, freezing nothing", () => {
    const value = { m: new Map() };

    expect(() => constant(value)).toThrow(
      new TypeError(
        "Expected an array, a plain object or a frozen object at 'm'",
      ),
    );

    expect(isFrozen(value)).toBe(false);
  });

  test("names nested paths and the root", () => {
    expect(() => constant({ a: [{ f() {} }] })).toThrow("'a.0.f'");
    expect(() => constant(new Set())).toThrow("the root");
  });

  test("accepts a frozen object of another kind as it is", () => {
    const held = {};
    const map = freeze(Object.assign(new Map(), { held }));

    expect(() => constant({ m: map })).not.toThrow();
    expect(isFrozen(held)).toBe(false);
  });

  test("holds on cycles", () => {
    const value: Record<string, unknown> = {};

    value.self = value;

    expect(constant(value)).toBe(value);
    expect(isFrozen(value)).toBe(true);
  });

  test("rejects accessors", () => {
    expect(() => {
      return constant({
        get a() {
          return 1;
        },
      });
    }).toThrow(new TypeError("Expected a data property at 'a'"));
  });
});
