import { describe, expectTypeOf, test } from "vitest";

import type { MinLengthTuple } from "@auaust/toolkit/types";

describe("MinLengthTuple", () => {
  test("gives a plain array for a negative length", () => {
    expectTypeOf<MinLengthTuple<string, -1>>().toEqualTypeOf<string[]>();

    expectTypeOf<MinLengthTuple<string, 1>>().toEqualTypeOf<
      [string, ...string[]]
    >();
  });
});
