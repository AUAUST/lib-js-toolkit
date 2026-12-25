import { describe, expectTypeOf, test } from "vitest";

import type { ExtractLiteral } from "@auaust/toolkit/types";

describe("ExtractLiteral", () => {
  test("keeps the literals of every primitive kind", () => {
    expectTypeOf<ExtractLiteral<true | 1 | 2n | "a">>().toEqualTypeOf<
      true | 1 | 2n | "a"
    >();

    expectTypeOf<ExtractLiteral<bigint | string>>().toBeNever();
  });
});
