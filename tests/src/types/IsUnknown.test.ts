import { describe, expectTypeOf, test } from "vitest";

import type { IsUnknown } from "@auaust/toolkit/types";

describe("IsUnknown", () => {
  test("accepts unknown alone", () => {
    expectTypeOf<IsUnknown<unknown>>().toEqualTypeOf<true>();
    expectTypeOf<IsUnknown<any>>().toEqualTypeOf<false>();
    expectTypeOf<IsUnknown<string>>().toEqualTypeOf<false>();
  });
});
