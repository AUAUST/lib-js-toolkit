import { describe, expect, expectTypeOf, test, vi } from "vitest";

import { map } from "@auaust/toolkit/object";
import { callable } from "@auaust/toolkit/protocol";

import { mappingCases } from "#tests/fixtures/mapping.ts";
import {
  createKeyMapper,
  createTriple,
  createValueTransformer,
} from "#tests/fixtures/objects.ts";
import { primitiveValues } from "#tests/fixtures/values.ts";

describe("map", () => {
  test.for(primitiveValues)("preserves non-object input %s", (input) => {
    // @ts-expect-error Non-object inputs are tolerated at runtime.
    expect(map(input)).toBe(input);
  });

  test.each(mappingCases)(
    "map handles %s",
    (_name, mapper, transformer, expected) => {
      const source = createTriple();
      const result = map(source, mapper, transformer);

      expect(result).not.toBe(source);
      expect(result).toEqual(Object.fromEntries(expected));
      expect(source).toEqual(createTriple());
    },
  );

  test("copies shallowly and types explicit names and exclusions", () => {
    const nested = {};

    const source = {
      a: 1,
      b: 2,
      nested,
    };

    const result = map(source, {
      a: "alpha",
      b: false,
    });

    expect(map(source).nested).toBe(nested);
    expect(result.nested).toBe(nested);
    expect(result.alpha).toBe(1);
    expectTypeOf(result).toEqualTypeOf<{ alpha: number; nested: {} }>();

    if (!false) {
      return;
    }

    // @ts-expect-error Renamed keys are removed from the result type.
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    result.a;

    // @ts-expect-error Excluded keys are removed from the result type.
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    result.b;
  });

  test("copies arrays and tuples into records without array metadata", () => {
    const copied = map([1, 2]);

    const result = map(
      [1, 2] as const,
      {
        0: "first",
        1: false,
      },
      (value, key, sourceKey) => {
        expectTypeOf(value).toEqualTypeOf<1 | 2>();
        expectTypeOf(key).toEqualTypeOf<"first">();
        expectTypeOf(sourceKey).toEqualTypeOf<`${number}`>();

        return String(value);
      },
    );

    expectTypeOf(copied).toEqualTypeOf<Record<`${number}`, number>>();

    expectTypeOf(result).toEqualTypeOf<{
      readonly first: string;
    }>();

    expect(Array.isArray(copied)).toBe(false);

    expect(result).toEqual({
      first: "1",
    });
  });

  test("maps source symbols and allows symbol destinations", () => {
    const sourceSymbol = Symbol("source");
    const destinationSymbol = Symbol("destination");

    const source = {
      entry: 4,
      [sourceSymbol]: "symbol value",
    };

    const copied = map(source);

    const result = map(
      source,
      {
        entry: destinationSymbol,
      },
      (value, key, sourceKey) => {
        expectTypeOf(value).toEqualTypeOf<number | string>();

        expectTypeOf(key).toEqualTypeOf<
          typeof destinationSymbol | typeof sourceSymbol
        >();

        expectTypeOf(sourceKey).toEqualTypeOf<"entry" | typeof sourceSymbol>();

        return String(value);
      },
    );

    expectTypeOf(copied).toEqualTypeOf<typeof source>();

    expectTypeOf(result).toEqualTypeOf<{
      [destinationSymbol]: string;
      [sourceSymbol]: string;
    }>();

    expect(copied[sourceSymbol]).toBe("symbol value");
    expect(Reflect.ownKeys(result)).toEqual([destinationSymbol, sourceSymbol]);
    expect(result[destinationSymbol]).toBe("4");
  });

  test("maps own enumerable keys when delegating value transformation", () => {
    const marker = Symbol("marker");
    const inheritedMarker = Symbol("inherited");
    const prototype = { inherited: 3, [inheritedMarker]: 4 };
    const source = { entry: 1, [marker]: 2 };

    Object.setPrototypeOf(source, prototype);
    Object.defineProperty(source, "entry", { enumerable: false });

    const visited: PropertyKey[] = [];

    const result = map(source, undefined, (value, key, sourceKey) => {
      visited.push(sourceKey);
      expect(key).toBe(sourceKey);
      expectTypeOf(value).toEqualTypeOf<number>();
      expectTypeOf(key).toEqualTypeOf<"entry" | typeof marker>();
      expectTypeOf(sourceKey).toEqualTypeOf<typeof key>();

      return value * 2;
    });

    expect(visited).toEqual([marker]);

    expectTypeOf(result).toEqualTypeOf<{ entry: number; [marker]: number }>();
    expect(result).toEqual({ [marker]: 4 });
    expect(Reflect.ownKeys(result)).toEqual([marker]);

    function generic<Source extends Record<PropertyKey, number>>(
      source: Source,
      key: keyof Source,
    ) {
      const output: { [Key in keyof Source]: Source[Key] } = { ...source };

      const result = map(source, undefined, (value, key, sourceKey) => {
        output[key] = value;
        output[sourceKey] = value;

        return String(value);
      });

      return result[key];
    }

    expect(generic(source, marker)).toBe("2");

    const tuple = map([1, 2] as const, undefined, (value, key) => {
      expectTypeOf(value).toEqualTypeOf<1 | 2>();
      expectTypeOf(key).toEqualTypeOf<`${number}`>();

      return String(value);
    });

    expectTypeOf(tuple).toEqualTypeOf<{
      readonly 0: string;
      readonly 1: string;
    }>();

    expect(tuple).toEqual({ 0: "1", 1: "2" });
  });

  test("transforms function properties when delegating value transformation", () => {
    const marker = Symbol("marker");
    const source = Object.assign(() => 1, { count: 2, [marker]: 3 });

    const result = map(source, undefined, String);

    expectTypeOf(result).toEqualTypeOf<{ count: string; [marker]: string }>();
    expect(Object.getPrototypeOf(result)).toBe(null);
    expect(result.count).toBe("2");
    expect(result[marker]).toBe("3");
    expect(result).not.toHaveProperty("length");
    expect(source.count).toBe(2);
    expect(source()).toBe(1);
    expect(map(source)).toBe(source);
    expect(map(source, { count: "total" }, String)).toBe(source);
  });

  test("passes values to mappers and original and mapped keys to transformers", () => {
    const mapper = vi.fn((key: string, _value: number) => {
      return key === "a" ? "renamed" : true;
    });

    const transformer = vi.fn(
      (value: number, key: PropertyKey, _sourceKey: string) => {
        return String(key) + ":" + value;
      },
    );

    const result = map(createTriple(), mapper, transformer);

    expect(mapper.mock.calls).toEqual([
      ["a", 1],
      ["b", 2],
      ["c", 3],
    ]);

    expect(transformer.mock.calls).toEqual([
      [1, "renamed", "a"],
      [2, "b", "b"],
      [3, "c", "c"],
    ]);

    expect(result).toEqual({
      renamed: "renamed:1",
      b: "b:2",
      c: "c:3",
    });
  });

  test("accepts callable key mappers and preserves literal keys", () => {
    const mapper = createKeyMapper();

    const result = map(
      {
        entry: 4,
      },
      mapper,
    );

    expectTypeOf(result).toEqualTypeOf<Record<"renamed", number>>();

    expect(result).toEqual({
      renamed: 4,
    });
  });

  test("accepts callable value transformers and preserves result types", () => {
    const transformer = createValueTransformer();

    const result = map(
      {
        entry: 4,
      },
      undefined,
      transformer,
    );

    expectTypeOf(result).toEqualTypeOf<{
      entry: string;
    }>();

    expect(result).toEqual({
      entry: "8:entry:entry",
    });
  });

  test("combines callable key and value transformations", () => {
    const result = map(
      {
        entry: 4,
      },
      {
        [callable](_key: "entry", _value: number) {
          return "renamed" as const;
        },
      },
      {
        [callable](value, key, sourceKey) {
          expectTypeOf(value).toEqualTypeOf<number>();
          expectTypeOf(key).toEqualTypeOf<"renamed">();
          expectTypeOf(sourceKey).toEqualTypeOf<"entry">();

          return `${value}:${key}:${sourceKey}`;
        },
      },
    );

    expectTypeOf(result).toEqualTypeOf<Record<"renamed", string>>();
    expect(result.renamed).toBe("4:renamed:entry");
  });
});
