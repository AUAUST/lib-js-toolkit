import { describe, expect, expectTypeOf, test } from "vitest";

import { forwardProperties } from "@auaust/toolkit/forwarder";

import { createDescriptorSource } from "#tests/fixtures/descriptors.ts";

describe("forwardProperties", () => {
  test("reads and writes through the handler", () => {
    const handler = {
      value: 1,
    };

    const forwarded = forwardProperties({}, handler, ["value"]);

    expectTypeOf(forwarded.value).toEqualTypeOf<number>();
    expect(forwarded.value).toBe(1);

    forwarded.value = 2;

    expect(handler.value).toBe(2);

    handler.value = 3;

    expect(forwarded.value).toBe(3);
  });

  test("uses the handler as the getter and setter receiver", () => {
    const handler = {
      multiplier: 10,
      _value: 1,
      get value() {
        return this.multiplier * this._value;
      },
      set value(value: number) {
        this._value = value;
      },
    };

    const forwarded = forwardProperties({}, handler, ["value"]);

    expect(forwarded.value).toBe(10);

    forwarded.value = 2;

    expect(handler._value).toBe(2);
  });

  test("mirrors descriptor flags from the handler", () => {
    const handler = createDescriptorSource();
    const forwarded = forwardProperties({}, handler, ["locked", "mutable"]);
    const locked = Object.getOwnPropertyDescriptor(forwarded, "locked")!;
    const mutable = Object.getOwnPropertyDescriptor(forwarded, "mutable")!;

    expect(locked.enumerable).toBe(false);
    expect(locked.configurable).toBe(false);
    expect(locked.set).toBeUndefined();
    expect(mutable.enumerable).toBe(true);
    expect(mutable.configurable).toBe(true);
    expect(mutable.set).toBeTypeOf("function");
  });

  test("allows descriptor flags to be overridden", () => {
    const handler = {
      value: 1,
    };

    const forwarded = forwardProperties({}, handler, [
      {
        property: "value",
        readonly: true,
        enumerable: false,
        configurable: false,
      },
    ]);

    const descriptor = Object.getOwnPropertyDescriptor(forwarded, "value")!;

    expect(descriptor.enumerable).toBe(false);
    expect(descriptor.configurable).toBe(false);
    expect(descriptor.set).toBeUndefined();
  });

  test("uses JavaScript descriptor defaults for missing handler properties", () => {
    const handler = {} as { later: string };
    const forwarded = forwardProperties({}, handler, ["later"]);
    const descriptor = Object.getOwnPropertyDescriptor(forwarded, "later")!;

    expect(descriptor.enumerable).toBe(true);
    expect(descriptor.configurable).toBe(true);
    expect(descriptor.set).toBeTypeOf("function");
    expect(forwarded.later).toBeUndefined();
  });

  test("supports symbol properties and rejects target collisions", () => {
    const property = Symbol("value");

    const handler = {
      [property]: 1,
    };

    const forwarded = forwardProperties({}, handler, [property]);

    expect(forwarded[property]).toBe(1);

    expect(() => {
      return forwardProperties(
        {
          [property]: 0,
        },
        handler,
        [property],
      );
    }).toThrow(
      `Existing property ${String(property)} cannot be forwarded on target.`,
    );
  });

  test("forwards from a nullable property of the target", () => {
    const target: { client?: { value: number } | null } = { client: null };

    const forwarded = forwardProperties(target, "client", "value");

    expectTypeOf(forwarded).toHaveProperty("value").toEqualTypeOf<number>();

    expect(() => forwarded.value).toThrow(TypeError);

    target.client = { value: 1 };

    expect(forwarded.value).toBe(1);
  });
});
