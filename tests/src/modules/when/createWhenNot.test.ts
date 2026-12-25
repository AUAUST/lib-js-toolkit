import { describe, expect, expectTypeOf, test, vi } from "vitest";

import { isString } from "@auaust/toolkit/string";
import { createWhenNot } from "@auaust/toolkit/when";

const whenNotString = createWhenNot(isString);

describe("createWhenNot", () => {
  test("narrows each branch to the opposite of the guard's", () => {
    const candidate = 1 as number | string;

    const result = whenNotString(
      candidate,
      (value) => {
        expectTypeOf(value).toEqualTypeOf<number>();

        return value + 1;
      },
      (value) => {
        expectTypeOf(value).toEqualTypeOf<string>();

        return value.length > 0;
      },
    );

    expect(result).toBe(2);
    expect(whenNotString("a", 1, (value) => value)).toBe("a");
    expectTypeOf(result).toEqualTypeOf<number | boolean>();
  });

  test("defaults to the candidate, otherwise to undefined", () => {
    const candidate = 1 as number | string;
    const result = whenNotString(candidate);

    expect(result).toBe(1);
    expect(whenNotString("a")).toBeUndefined();
    expectTypeOf(result).toEqualTypeOf<number | undefined>();
  });

  test("forwards its receiver to the resolved branch", () => {
    const context = {};
    const branch = vi.fn();

    whenNotString.call(context, 1, branch);

    expect(branch.mock.contexts).toEqual([context]);
  });
});
