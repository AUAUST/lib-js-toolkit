import { describe, expect, expectTypeOf, test } from "vitest";

import * as composer from "@auaust/toolkit/composer";
import { keys } from "@auaust/toolkit/object";

describe("methods", () => {
  test("defines each method non-enumerable, with optional and rest arguments", () => {
    const methods = {
      collect(first?: string, ...rest: string[]) {
        return [first, ...rest];
      },
    };

    const result = composer.compose({}, composer.methods(methods));

    expect(result.collect).toBe(methods.collect);
    expect(result.collect("a", "b")).toEqual(["a", "b"]);
    expect(keys(result)).toEqual([]);
    expectTypeOf(result).toEqualTypeOf<{ collect: typeof methods.collect }>();
    expect(composer.compose({}, composer.methods({}))).toEqual({});
  });
});
