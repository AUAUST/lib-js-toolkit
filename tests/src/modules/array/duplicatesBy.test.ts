import { describe, expect, expectTypeOf, test } from "vitest";

import { duplicatesBy } from "@auaust/toolkit/array";

const items = [
  { id: "a", rank: 1 },
  { id: "b", rank: 2 },
  { id: "a", rank: 3 },
  { id: "a", rank: 4 },
];

describe("duplicatesBy", () => {
  test("gives the first item repeating each key, by keyer or property", () => {
    const result = duplicatesBy(items, "id");

    expect(result).toEqual([items[2]]);

    expect(
      duplicatesBy(items, (item, index) => {
        return index > 1 && item.id;
      }),
    ).toEqual([items[1], items[3]]);

    expectTypeOf(result).toEqualTypeOf<{ id: string; rank: number }[]>();
  });

  test("skips holes", () => {
    // eslint-disable-next-line no-sparse-arrays -- holes are the case under test
    const sparse = [, ,];

    expect(duplicatesBy(sparse, String)).toEqual([]);
  });

  test("throws on an invalid keyer and passes nullish through", () => {
    expect(() => duplicatesBy(items, {} as never)).toThrow(TypeError);
    expect(duplicatesBy(null, "id" as never)).toBeUndefined();
  });
});
