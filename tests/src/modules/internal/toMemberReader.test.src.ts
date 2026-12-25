import { describe, expect, expectTypeOf, test, vi } from "vitest";

import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";

describe("toMemberReader", () => {
  test("returns a callback as is", () => {
    const read = vi.fn((value: string, index: number) => value + index);

    expect(toMemberReader(read)).toBe(read);
  });

  test("reads a member, calling it when it is a method", () => {
    const user = {
      name: "Ada",
      greet() {
        return `Hi ${this.name}`;
      },
    };

    expect(toMemberReader("name")(user)).toBe("Ada");
    expect(toMemberReader("greet")(user)).toBe("Hi Ada");
    expect(toMemberReader("name")(undefined)).toBeUndefined();
  });

  test("throws on anything else", () => {
    // @ts-expect-error: neither a function nor a property key
    expect(() => toMemberReader({})).toThrow(TypeError);
  });

  test("keeps the parameters of the callback", () => {
    expectTypeOf(
      toMemberReader((value: string) => value.length),
    ).parameters.toEqualTypeOf<[value: string]>();

    expectTypeOf(
      toMemberReader((value: string, index: number) => value.at(index)),
    ).parameters.toEqualTypeOf<[value: string, index: number]>();
  });
});
