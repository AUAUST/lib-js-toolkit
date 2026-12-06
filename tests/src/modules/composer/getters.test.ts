import { describe, expect, expectTypeOf, test } from "vitest";

import * as composer from "@auaust/toolkit/composer";

describe("getters", () => {
  test("preserves symbol keys and receiver binding", () => {
    const token = Symbol("token");

    const result = composer.compose(
      {
        count: 2,
      },
      composer.getters({
        [token](this: { count: number }) {
          return this.count;
        },
      }),
    );

    expect(result[token]).toBe(2);

    expectTypeOf(result).toEqualTypeOf<{
      count: number;
      readonly [token]: number;
    }>();

    expect(composer.compose({}, composer.getters({}))).toEqual({});
  });
});
