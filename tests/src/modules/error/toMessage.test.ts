import { describe, expect, expectTypeOf, test } from "vitest";

import { toMessage } from "@auaust/toolkit/error";

describe("toMessage", () => {
  test("gives an error's message and a string as is", () => {
    const message = toMessage(new TypeError("boom"));

    expect(message).toBe("boom");
    expect(toMessage("boom")).toBe("boom");
    expect(toMessage("")).toBe("");
    expectTypeOf(message).toEqualTypeOf<string>();
  });

  test("inspects any other value", () => {
    expect(toMessage({ code: 1 })).toBe("{ code: 1 }");
    expect(toMessage(undefined)).toBe("undefined");
  });
});
