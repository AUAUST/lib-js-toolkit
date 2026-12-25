import { describe, expect, expectTypeOf, test } from "vitest";

import { groupByToMap } from "@auaust/toolkit/array";

describe("groupByToMap", () => {
  test("keeps any key as is, in order", () => {
    const odd = { odd: true };

    const result = groupByToMap([1, 2, 3], (value) => {
      return value % 2 === 0 ? undefined : odd;
    });

    expect([...result]).toEqual([
      [odd, [1, 3]],
      [undefined, [2]],
    ]);

    expect(result.has(odd)).toBe(true);

    expectTypeOf(result).toEqualTypeOf<
      Map<{ odd: boolean } | undefined, number[]>
    >();
  });

  test("keys by a property name, calling methods", () => {
    const at = new Date(0);
    const item = { at, id: () => 1 };
    const byDate = groupByToMap([item], "at");
    const byId = groupByToMap([item], "id");

    expect(byDate.get(at)).toEqual([item]);
    expect(byId.get(1)).toEqual([item]);

    expectTypeOf(byDate).toEqualTypeOf<
      Map<Date, { at: Date; id(): number }[]>
    >();

    expectTypeOf(byId).toEqualTypeOf<
      Map<number, { at: Date; id(): number }[]>
    >();
  });

  test("skips holes", () => {
    // eslint-disable-next-line no-sparse-arrays -- holes are the case under test
    const sparse = [, ,];

    expect(groupByToMap(sparse, String)).toEqual(new Map());
  });

  test("throws on invalid arguments and passes nullish through", () => {
    expect(() => groupByToMap(42 as never, "id" as never)).toThrow(TypeError);
    expect(() => groupByToMap([1], {} as never)).toThrow(TypeError);
    expect(groupByToMap(null, "id" as never)).toBeUndefined();
  });
});
