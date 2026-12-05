import { describe, expect, expectTypeOf, test } from "vitest";

import { forwardAs, forwardMethods } from "@auaust/toolkit/forwarder";

import { createKeyedCollections } from "#tests/fixtures/values.ts";

describe("forwardMethods", () => {
  test.for(createKeyedCollections())("accepts native target %s", (target) => {
    const result = forwardMethods({}, target, "get");

    expect(result.get("key")).toBe(target.get("key"));
    expectTypeOf(result.get("key")).toEqualTypeOf<string | null | undefined>();
  });

  test("calls methods on the handler object when invoked on the target object", () => {
    const handler = {
      value: 42,
      greet(name: string) {
        return `${this.value} times hello, ${name}!`;
      },
    };

    const target = {};
    const forwarded = forwardMethods(target, handler, "greet");
    const result = forwarded.greet("World");

    expect(result).toBe("42 times hello, World!");
  });

  test("forwards multiple methods", () => {
    const handler = {
      add(a: number, b: number) {
        return a + b;
      },
      multiply(a: number, b: number) {
        return a * b;
      },
    };

    const target = {};
    const forwarded = forwardMethods(target, handler, ["add", "multiply"]);
    const sum = forwarded.add(2, 3);
    const product = forwarded.multiply(4, 5);

    expect(sum).toBe(5);
    expect(product).toBe(20);
  });

  test("preserves the handler's context", () => {
    const handler = {
      factor: 10,
      scale(value: number) {
        return value * this.factor;
      },
    };

    const target = {};
    const forwarded = forwardMethods(target, handler, "scale");
    const result = forwarded.scale(5);

    expect(result).toBe(50);
  });

  test("throws an error if the target already has the method", () => {
    const handler = {
      greet(name: string) {
        return `Hello, ${name}!`;
      },
    };

    const target = {
      greet() {
        return "This is the target's greet method.";
      },
    };

    expect(() => {
      forwardMethods(target, handler, "greet");
    }).toThrow("Existing property greet cannot be forwarded on target.");
  });

  test("handles symbol-named methods", () => {
    const sym = Symbol("uniqueMethod");

    const handler = {
      [sym](message: string) {
        return `Message: ${message}`;
      },
    };

    const targetOne = {};
    const targetMany = {};
    const forwardedOne = forwardMethods(targetOne, handler, sym);
    const forwardedMany = forwardMethods(targetMany, handler, [sym]);
    const resultOne = forwardedOne[sym]("Hello Symbol");
    const resultMany = forwardedMany[sym]("Hello Symbol");

    expect(resultOne).toBe("Message: Hello Symbol");
    expect(resultMany).toBe("Message: Hello Symbol");
  });

  test("preserves signatures and aliases across mixed method inputs", () => {
    const alias = Symbol("alias");

    const handler = {
      factor: 3,
      0(value: number) {
        return value * this.factor;
      },
      greet(name: string) {
        return `Hello, ${name}!`;
      },
      enabled() {
        return true;
      },
    };

    const target = {
      label: "target",
    };

    const forwarded = forwardMethods(
      target,
      handler,
      [
        0,
        {
          method: "greet",
          as: alias,
        },
      ],
      forwardAs("enabled", 1),
    );

    expectTypeOf(forwarded).toEqualTypeOf<{
      label: string;
      0(value: number): number;
      [alias](name: string): string;
      1(): boolean;
    }>();

    expect(forwarded).toBe(target);
    expect(forwarded[0](4)).toBe(12);
    expect(forwarded[alias]("World")).toBe("Hello, World!");
    expect(forwarded[1]()).toBe(true);
  });

  test("forwards from a nullable property of the target", () => {
    interface Client {
      greet(name: string): string;
    }

    const target: { client?: Client } = {};

    const forwarded = forwardMethods(target, "client", "greet");

    expectTypeOf(forwarded.greet).toEqualTypeOf<Client["greet"]>();

    expect(() => forwarded.greet("World")).toThrow(TypeError);

    target.client = { greet: (name) => `Hello, ${name}!` };

    expect(forwarded.greet("World")).toBe("Hello, World!");
  });

  test("forwards from a primitive held by a property of the target", () => {
    const target = { label: "abc" };
    const forwarded = forwardMethods(target, "label", "toUpperCase");

    expect(forwarded.toUpperCase()).toBe("ABC");

    target.label = "xyz";

    expect(forwarded.toUpperCase()).toBe("XYZ");
  });
});
