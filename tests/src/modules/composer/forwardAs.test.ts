import { describe, expect, expectTypeOf, test } from "vitest";

import * as composer from "@auaust/toolkit/composer";

describe("forwardAs", () => {
  test.each(["property", 0, Symbol("property")] as const)(
    "preserves key %s and alias literals",
    (key) => {
      const result = composer.forwardAs(key, "alias");

      expect(result).toEqual({
        property: key,
        as: "alias",
      });

      expectTypeOf(result).toEqualTypeOf<
        composer.ForwardAs<typeof key, "alias">
      >();
    },
  );
});
