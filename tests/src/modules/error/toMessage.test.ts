import { describe, expect, expectTypeOf, test } from "vitest";

import { toMessage } from "@auaust/toolkit/error";

import { createHostileObjects } from "#tests/fixtures/objects.ts";

describe("toMessage", () => {
  test("gives an error's message and a string as is", () => {
    const message = toMessage(new TypeError("boom"));

    expect(message).toBe("boom");
    expect(toMessage("boom")).toBe("boom");
    expect(toMessage("")).toBe("");
    expectTypeOf(message).toEqualTypeOf<string>();
  });

  test("gives the string message of any object, one its class defines included", () => {
    class Failure {
      declare message: string;

      static {
        this.prototype.message = "inherited";
      }
    }

    expect(toMessage({ message: "own" })).toBe("own");
    expect(toMessage({ message: "" })).toBe("");
    expect(toMessage(new Failure())).toBe("inherited");
  });

  test("converts any other value with String", () => {
    expect(toMessage(undefined)).toBe("undefined");
    expect(toMessage(Symbol("a"))).toBe("Symbol(a)");
    expect(toMessage({ code: 1 })).toBe("[object Object]");
    expect(toMessage({ message: 1, toString: () => "text" })).toBe("text");
  });

  test("falls back to String when reading the message throws", () => {
    const input = {
      get message() {
        throw new RangeError("getter");
      },
      toString: () => "text",
    };

    expect(toMessage(input)).toBe("text");
  });

  test.for(createHostileObjects())("never throws: %s", ([, input]) => {
    expect(toMessage(input)).toBe("[object Object]");
  });
});
