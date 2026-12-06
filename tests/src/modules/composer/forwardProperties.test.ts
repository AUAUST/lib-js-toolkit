import { describe, expect, expectTypeOf, test } from "vitest";

import * as composer from "@auaust/toolkit/composer";
import { defineProperty, keys } from "@auaust/toolkit/object";

describe("forwardProperties", () => {
  test("reads and writes the source live", () => {
    const source: { value: number; extra?: string } = { value: 1 };

    const result = composer.compose(
      {},
      composer.forwardProperties(source, "value", "extra"),
    );

    expect(result.value).toBe(1);

    result.value = 2;
    source.extra = "set";

    expect(source.value).toBe(2);
    expect(result.extra).toBe("set");

    expectTypeOf(result).toEqualTypeOf<{
      value: number;
      extra: string | undefined;
    }>();
  });

  test("uses the source as accessor receiver", () => {
    const source = {
      stored: 1,
      get doubled() {
        return this.stored * 2;
      },
      set doubled(value: number) {
        this.stored = value / 2;
      },
    };

    const result = composer.compose(
      {},
      composer.forwardProperties(source, "doubled"),
    );

    result.doubled = 10;

    expect(source.stored).toBe(5);
    expect(result.doubled).toBe(10);
  });

  test("mirrors the source property's enumerability", () => {
    const source = defineProperty(
      {
        shown: 1,
      },
      "hidden",
      {
        value: 2,
        writable: true,
      },
    );

    const result = composer.compose(
      {},
      composer.forwardProperties(source, "shown", "hidden"),
    );

    expect(keys(result)).toEqual(["shown"]);
  });

  test("renames and forbids writes through options", () => {
    const source = { value: 1, other: 2 };

    const result = composer.compose(
      {},
      composer.forwardProperties(source, composer.forwardAs("value", "alias"), {
        property: "other",
        readonly: true,
      }),
    );

    expect(result.alias).toBe(1);
    expect(result.other).toBe(2);

    expect(Reflect.set(result, "other", 3)).toBe(false);
    expect(source.other).toBe(2);

    expectTypeOf(result).toEqualTypeOf<{
      alias: number;
      readonly other: number;
    }>();
  });

  test("throws when the source rejects a write", () => {
    const fixed = 1;

    const source = defineProperty({}, "fixed", { value: fixed });

    const result = composer.compose(
      {},
      composer.forwardProperties(source, "fixed"),
    );

    expect(() => Reflect.set(result, "fixed", 2)).toThrow(TypeError);
  });

  describe("from a property of the target", () => {
    test("reads and writes through the current source", () => {
      const target = {
        client: { value: 1 },
      };

      const result = composer.compose(
        target,
        composer.forwardProperties("client", "value"),
      );

      expectTypeOf(result.value).toEqualTypeOf<number>();
      expect(result.value).toBe(1);

      const other = { value: 5 };

      target.client = other;
      result.value = 7;

      expect(other.value).toBe(7);
    });

    test("throws while the source is nullish", () => {
      const target: { client: { value: number } | null } = { client: null };

      const result = composer.compose(
        target,
        composer.forwardProperties("client", {
          property: "value",
          readonly: true,
        }),
      );

      expectTypeOf(result).toHaveProperty("value").toEqualTypeOf<number>();
      expect(() => result.value).toThrow(TypeError);

      target.client = { value: 2 };

      expect(result.value).toBe(2);
    });

    test("throws when writing to a primitive source", () => {
      const target = { label: "abc" };

      const result = composer.compose(
        target,
        composer.forwardProperties("label", "length"),
      );

      expect(result.length).toBe(3);

      expect(() => {
        result.length = 1;
      }).toThrow(TypeError);
    });

    test("rejects a member the source lacks", () => {
      if (!false) {
        return;
      }

      const target = {
        client: { value: 1 },
      };

      composer.compose(
        target,
        // @ts-expect-error `missing` is not a property of the source.
        composer.forwardProperties("client", "missing"),
      );
    });
  });
});
