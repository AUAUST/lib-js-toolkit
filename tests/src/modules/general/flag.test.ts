import { describe, expect, expectTypeOf, test } from "vitest";

import { flag } from "@auaust/toolkit";
import type { LocaleOptions } from "@auaust/toolkit/string";

interface Options {
  step?: number;
  clamp?: boolean;
}

describe("flag", () => {
  test("returns an options object as is", () => {
    const options: Options = { step: 2, clamp: true };
    const result = flag<Options, "step">(options, "step");

    expect(result).toBe(options);
    expectTypeOf(result).toEqualTypeOf<Options>();
  });

  test("wraps a primitive under the canonical property", () => {
    expect(flag<Options, "step">(3, "step")).toEqual({ step: 3 });
  });

  test("gives an empty object for undefined", () => {
    expect(flag<Options, "step">(undefined, "step")).toEqual({});
  });
});

test("resolves options or their canonical field alone", () => {
  const options: LocaleOptions = { locale: "tr" };
  const locale = new Intl.Locale("tr");

  expect(flag<LocaleOptions, "locale">(options, "locale")).toBe(options);

  expect(flag<LocaleOptions, "locale">(locale, "locale")).toEqual({
    locale,
  });

  expect(flag<LocaleOptions, "locale">(undefined, "locale")).toEqual({});
});

test("rejects options the shorthand cannot stand for", () => {
  // @ts-expect-error A required field is missing from the resolved options.
  flag<{ field: string }, "field">("a", "field");
  // @ts-expect-error A sibling field is required.
  flag<{ field?: string; other: number }, "field">("a", "field");
  // @ts-expect-error The field accepts a plain object.
  flag<{ field?: { name: string } }, "field">(undefined, "field");
  // @ts-expect-error One member of the field accepts a plain object.
  flag<{ field?: string | { name?: string } }, "field">("a", "field");
  // @ts-expect-error An unknown field accepts a plain object.
  flag<{ field?: unknown }, "field">("a", "field");
});
