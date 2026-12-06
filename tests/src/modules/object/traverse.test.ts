import { describe, expect, test } from "vitest";

import { traverse } from "@auaust/toolkit/object";

describe("traverse", () => {
  test("visits depth-first in key order, every own key included", () => {
    const key = Symbol("key");
    const visits: [unknown, readonly PropertyKey[]][] = [];

    const value = {
      a: { b: 1 },
      c: [2],
      [key]: 3,
    };

    traverse(value, (current, path) => {
      visits.push([current, path]);

      return true;
    });

    expect(visits).toEqual([
      [value, []],
      [value.a, ["a"]],
      [1, ["a", "b"]],
      [value.c, ["c"]],
      [2, ["c", "0"]],
      [1, ["c", "length"]],
      [3, [key]],
    ]);
  });

  test("enters only the objects the visitor returns true for", () => {
    const paths: (readonly PropertyKey[])[] = [];

    traverse(
      {
        a: { b: 1 },
      },
      (_, path) => {
        paths.push(path);

        return path.length === 0;
      },
    );

    expect(paths).toEqual([[], ["a"]]);
  });

  test("reaches each object once", () => {
    const shared = {};
    const value: Record<string, unknown> = { a: shared, b: shared };

    value.self = value;

    const reached: unknown[] = [];

    traverse(value, (current) => {
      reached.push(current);

      return true;
    });

    expect(reached).toEqual([value, shared]);
  });

  test("passes accessors' descriptors without invoking them", () => {
    const descriptors: (PropertyDescriptor | undefined)[] = [];

    traverse(
      {
        get a(): never {
          throw new Error("invoked");
        },
      },
      (current, _, descriptor) => {
        descriptors.push(descriptor);

        return true;
      },
    );

    expect(descriptors[0]).toBeUndefined();
    expect(descriptors[1]?.get).toBeTypeOf("function");
  });
});
