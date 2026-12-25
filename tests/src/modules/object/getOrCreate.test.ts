import { describe, expect, expectTypeOf, test } from "vitest";

import { getOrCreate } from "@auaust/toolkit/object";

import { createObjects } from "#tests/fixtures/values.ts";

describe("getOrCreate", () => {
  test.for(createObjects())("accepts native target %s", (target) => {
    const result = getOrCreate(target, "fixture", Map<string, number>);

    expect(result).toBeInstanceOf(Map);
    expect(getOrCreate(target, "fixture", Map)).toBe(result);
    expectTypeOf(result).toEqualTypeOf<Map<string, number>>();
  });

  test("infers the instance and reuses existing values", () => {
    const target = {};
    const result = getOrCreate(target, "items", Map<string, number>);

    expectTypeOf(result).toEqualTypeOf<Map<string, number>>();
    expect(result).toBeInstanceOf(Map);
    expect(getOrCreate(target, "items", Map)).toBe(result);
  });

  test("preserves present and optional types", () => {
    const target: { value?: number } = {};

    const present = {
      value: undefined,
    };

    expectTypeOf(getOrCreate(target, "value", Date)).toEqualTypeOf<
      number | Date | undefined
    >();

    expectTypeOf(
      getOrCreate(present, "value", Date),
    ).toEqualTypeOf<undefined>();

    expect(getOrCreate(present, "value", Date)).toBeUndefined();

    if (!false) {
      return;
    }

    // eslint-disable-next-line engrenage/no-extraneous-class
    class RequiresArgument {
      constructor(ignored: number) {}
    }

    // @ts-expect-error The constructor is called without arguments.
    getOrCreate({}, "value", RequiresArgument);
  });

  test("creates values under inherited names", () => {
    const target = {};

    expect(getOrCreate(target, "toString", Map)).toBeInstanceOf(Map);
    expect(Object.hasOwn(target, "toString")).toBe(true);
  });
});
