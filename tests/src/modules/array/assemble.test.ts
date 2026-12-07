import { describe, expect, expectTypeOf, test } from "vitest";

import { assemble } from "@auaust/toolkit/array";

describe("assemble", () => {
  test("concatenates the items of each part in order, skipping false, null and undefined", () => {
    const port = 8080 as number | undefined;
    const interactive = false as boolean;
    const first = ["exec", "--store"];

    const result = assemble(
      first,
      port != null && ["--port", String(port)],
      !interactive && ["--no-input"],
      null,
      undefined,
    );

    expect(result).toEqual(["exec", "--store", "--port", "8080", "--no-input"]);
    expect(result).not.toBe(first);
    expect(first).toEqual(["exec", "--store"]);

    expectTypeOf(result).toEqualTypeOf<string[]>();
  });

  test("keeps falsy and array items, and returns a new array without parts", () => {
    expect(assemble([0, null], [[1], undefined])).toEqual([
      0,
      null,
      [1],
      undefined,
    ]);

    expect(assemble()).toEqual([]);
    expect(assemble(false)).toEqual([]);

    expectTypeOf(assemble()).toEqualTypeOf<never[]>();
  });

  test("unions the item types of the parts, accepting readonly arrays and iterables", () => {
    const flag = true as boolean;

    const result = assemble([1, 2] as const, flag && new Set(["a"]), [
      true,
    ] as readonly boolean[]);

    expect(result).toEqual([1, 2, "a", true]);
    expectTypeOf(result).toEqualTypeOf<(1 | 2 | string | boolean)[]>();
  });

  test("throws on a string part", () => {
    expect(() => assemble(["a"], "bc" as never)).toThrow(TypeError);
  });
});
