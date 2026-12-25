import { describe, expect, expectTypeOf, test } from "vitest";

import { keyByToMap } from "@auaust/toolkit/array";

describe("keyByToMap", () => {
  test("keeps any key as is, in order", () => {
    const odd = { odd: true };

    const result = keyByToMap([1, 2, 3], (value) => {
      return value % 2 === 0 ? undefined : odd;
    });

    expect([...result]).toEqual([
      [odd, 3],
      [undefined, 2],
    ]);

    expect(result.has(odd)).toBe(true);

    expectTypeOf(result).toEqualTypeOf<
      Map<{ odd: boolean } | undefined, number>
    >();
  });

  test("keys by a property name, calling methods", () => {
    const at = new Date(0);
    const item = { at, id: () => 1 };
    const byDate = keyByToMap([item], "at");
    const byId = keyByToMap([item], "id");

    expect(byDate.get(at)).toEqual(item);
    expect(byId.get(1)).toEqual(item);

    expectTypeOf(byDate).toEqualTypeOf<Map<Date, { at: Date; id(): number }>>();

    expectTypeOf(byId).toEqualTypeOf<Map<number, { at: Date; id(): number }>>();
  });

  test("skips holes", () => {
    // eslint-disable-next-line no-sparse-arrays -- holes are the case under test
    const sparse = [, ,];

    expect(keyByToMap(sparse, String)).toEqual(new Map());
  });

  test("throws on invalid arguments and passes nullish through", () => {
    expect(() => keyByToMap(42 as never, "id" as never)).toThrow(TypeError);
    expect(() => keyByToMap([1], {} as never)).toThrow(TypeError);
    expect(keyByToMap(null, "id" as never)).toBeUndefined();
  });
});
