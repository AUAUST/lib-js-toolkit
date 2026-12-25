import { describe, expect, expectTypeOf, test } from "vitest";

import { isArray } from "@auaust/toolkit";
import {
  mapKeys,
  type FunctionMappedKey,
  type MappedSource,
  type RecordMappedKey,
} from "@auaust/toolkit/object";

import { createKeyMapper } from "#tests/fixtures/objects.ts";

describe("mapKeys", () => {
  test("returns a copy with unchanged values", () => {
    const source = {
      a: 1,
      b: "two",
    };

    const result = mapKeys(source, {
      a: "alpha",
    });

    expect(result).toEqual({
      alpha: 1,
      b: "two",
    });

    expect(result).not.toBe(source);
    expectTypeOf(result).toEqualTypeOf<{ alpha: number; b: string }>();
  });

  test("maps, retains, and excludes keys with a function", () => {
    const result = mapKeys(
      {
        a: 1,
        b: 2,
        c: 3,
      },
      (key) => {
        if (key === "a") {
          return "alpha";
        }

        return key === "b";
      },
    );

    expect(result).toEqual({
      alpha: 1,
      b: 2,
    });
  });

  test("uses Object.keys semantics for arrays", () => {
    const result = mapKeys([10, 20], (key, value) => {
      expectTypeOf(key).toEqualTypeOf<`${number}`>();
      expectTypeOf(value).toEqualTypeOf<number>();

      return `item-${String(key)}`;
    });

    expect(result).toEqual({
      "item-0": 10,
      "item-1": 20,
    });

    expect(isArray(result)).toBe(false);
  });

  test("copies tuple indices into records and supports numeric mapping keys", () => {
    const source = [10, "twenty"] as const;
    const copied = mapKeys(source);

    const result = mapKeys(source, {
      0: "first",
      1: false,
    });

    expectTypeOf(copied).toEqualTypeOf<{
      readonly 0: 10;
      readonly 1: "twenty";
    }>();

    expectTypeOf(copied).toEqualTypeOf<MappedSource<typeof source>>();

    expectTypeOf<
      RecordMappedKey<"0", { 0: "first" }>
    >().toEqualTypeOf<"first">();

    expectTypeOf(result).toEqualTypeOf<{
      readonly first: 10;
    }>();

    expect(result).toEqual({
      first: 10,
    });

    expect(isArray(copied)).toBe(false);
  });

  test("types a record mapping as the runtime resolves it", () => {
    expectTypeOf<
      RecordMappedKey<"a" | "b", { a: undefined }>
    >().toEqualTypeOf<"b">();

    expectTypeOf<RecordMappedKey<"a", { a: null }>>().toEqualTypeOf<never>();

    expectTypeOf<
      RecordMappedKey<"a", { a: "x" | false | undefined }>
    >().toEqualTypeOf<"x">();

    expectTypeOf<RecordMappedKey<"a", { a: "x" | true }>>().toEqualTypeOf<
      "a" | "x"
    >();

    expectTypeOf<RecordMappedKey<"a", { a?: "x" }>>().toEqualTypeOf<
      "a" | "x"
    >();

    expectTypeOf<RecordMappedKey<"a", Record<string, "x">>>().toEqualTypeOf<
      "a" | "x"
    >();

    const map: Record<string, undefined> = { a: undefined };

    expect(mapKeys({ a: 1, b: 2 }, map)).toEqual({ b: 2 });
  });

  test("maps own enumerable keys alone, symbols included", () => {
    const marker = Symbol("marker");

    const source = {
      entry: 4,
      [marker]: "symbol value",
    };

    const copied = mapKeys(source);

    const heir = Object.create(
      {
        inherited: 1,
      },
      {
        hidden: { value: 2 },
      },
    );

    expect(mapKeys(heir, () => true)).toEqual({});

    const result = mapKeys(source, (key, value) => {
      expectTypeOf(key).toEqualTypeOf<"entry" | typeof marker>();
      expectTypeOf(value).toEqualTypeOf<number | string>();

      return true;
    });

    expectTypeOf(copied).toEqualTypeOf<typeof source>();

    expectTypeOf(result).toEqualTypeOf<
      Record<"entry" | typeof marker, number | string>
    >();

    expect(copied[marker]).toBe("symbol value");
    expect(Reflect.ownKeys(result)).toEqual(["entry", marker]);
  });

  test("normalizes numeric source and destination names", () => {
    const result = mapKeys(
      {
        0: "zero",
      },
      {
        0: 1,
      },
    );

    expectTypeOf(result).toEqualTypeOf<{
      1: string;
    }>();

    expect(result).toEqual({
      1: "zero",
    });
  });

  test("accepts callable key mappers and preserves literal keys", () => {
    const mapper = createKeyMapper();

    const result = mapKeys(
      {
        entry: 4,
      },
      mapper,
    );

    expectTypeOf(result).toEqualTypeOf<Record<"renamed", number>>();

    expectTypeOf<
      FunctionMappedKey<{ entry: number }, typeof mapper>
    >().toEqualTypeOf<"renamed">();

    expect(result).toEqual({
      renamed: 4,
    });
  });
});
