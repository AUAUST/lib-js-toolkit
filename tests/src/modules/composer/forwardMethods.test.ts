import { describe, expect, expectTypeOf, test } from "vitest";

import * as composer from "@auaust/toolkit/composer";
import { StateError } from "@auaust/toolkit/errors";
import { keys, ownDescriptor } from "@auaust/toolkit/object";

import { createKeyedCollections } from "#tests/fixtures/values.ts";

function createClient(value: number) {
  return {
    value,
    add(amount: number) {
      return this.value + amount;
    },
  };
}

describe("forwardMethods", () => {
  test.for(createKeyedCollections())("accepts native source %s", (source) => {
    const result = composer.compose({}, composer.forwardMethods(source, "get"));

    expect(result.get("key")).toBe(source.get("key"));
    expectTypeOf(result.get("key")).toEqualTypeOf<string | null | undefined>();
  });

  test("calls the source's method with the source as `this`", () => {
    const source = createClient(42);

    const result = composer.compose({}, composer.forwardMethods(source, "add"));

    expect(result.add(1)).toBe(43);
    expect(result.add.call({ value: 0 }, 1)).toBe(43);
    expect(result.add).not.toBe(source.add);
    expectTypeOf(result.add).toEqualTypeOf<typeof source.add>();
  });

  test("defines class-method descriptors", () => {
    const result = composer.compose(
      {},
      composer.forwardMethods(createClient(1), "add"),
    );

    expect(keys(result)).toEqual([]);

    expect(ownDescriptor(result, "add")).toEqual({
      value: expect.any(Function),
      writable: true,
      enumerable: false,
      configurable: true,
    });
  });

  test("renames through forwardAs, with numeric and symbol keys", () => {
    const token = Symbol("token");

    const source = {
      0: (value: number) => value * 3,
      [token]: () => true,
      greet: (name: string) => `Hello, ${name}!`,
    };

    const result = composer.compose(
      {},
      composer.forwardMethods(
        source,
        0,
        token,
        composer.forwardAs("greet", "hello"),
      ),
    );

    expect(result[0](4)).toBe(12);
    expect(result[token]()).toBe(true);
    expect(result.hello("World")).toBe("Hello, World!");

    expectTypeOf(result).toEqualTypeOf<{
      0(value: number): number;
      [token](): boolean;
      hello(name: string): string;
    }>();
  });

  test("throws when the target owns a forwarded name", () => {
    expect(() => {
      return composer.compose(
        { add: 1 },
        composer.forwardMethods(createClient(1), "add"),
      );
    }).toThrow(StateError);
  });

  describe("from a property of the target", () => {
    test("resolves the source on every call", () => {
      const target = { client: createClient(1) };

      const result = composer.compose(
        target,
        composer.forwardMethods("client", composer.forwardAs("add", "run")),
      );

      expectTypeOf(result.run).toEqualTypeOf<
        (typeof target)["client"]["add"]
      >();

      expect(result.run(10)).toBe(11);

      target.client = createClient(5);

      expect(result.run(10)).toBe(15);
    });

    test("throws while the source is nullish", () => {
      const target: { client?: ReturnType<typeof createClient> | null } = {
        client: null,
      };

      const result = composer.compose(
        target,
        composer.forwardMethods("client", "add"),
      );

      expectTypeOf(result.add).toEqualTypeOf<(amount: number) => number>();
      expect(() => result.add(1)).toThrow(TypeError);

      target.client = createClient(2);

      expect(result.add(1)).toBe(3);
    });

    test("forwards from a primitive", () => {
      const target = { label: "abc" };

      const result = composer.compose(
        target,
        composer.forwardMethods("label", "toUpperCase"),
      );

      expect(result.toUpperCase()).toBe("ABC");

      target.label = "xyz";

      expect(result.toUpperCase()).toBe("XYZ");
    });

    test("rejects a missing key or a member that is not a method", () => {
      if (!false) {
        return;
      }

      const target = { client: createClient(1) };

      // @ts-expect-error `missing` is not a key of the target.
      composer.compose(target, composer.forwardMethods("missing", "add"));
      // @ts-expect-error `value` is not a method of the source.
      composer.compose(target, composer.forwardMethods("client", "value"));
    });
  });
});
