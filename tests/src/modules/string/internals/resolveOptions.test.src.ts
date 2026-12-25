import { expect, test } from "vitest";

import { resolveOptions } from "#modules/string/internals/resolveOptions.ts";
import type { LocaleOptions } from "#modules/string/types";

test("resolves options or their canonical field alone", () => {
  const options: LocaleOptions = { locale: "tr" };
  const locale = new Intl.Locale("tr");

  expect(resolveOptions<LocaleOptions, "locale">(options, "locale")).toBe(
    options,
  );

  expect(resolveOptions<LocaleOptions, "locale">(locale, "locale")).toEqual({
    locale,
  });

  expect(resolveOptions<LocaleOptions, "locale">(undefined, "locale")).toEqual(
    {},
  );
});

test("rejects options the shorthand cannot stand for", () => {
  // @ts-expect-error A required field is missing from the resolved options.
  resolveOptions<{ field: string }, "field">("a", "field");
  // @ts-expect-error A sibling field is required.
  resolveOptions<{ field?: string; other: number }, "field">("a", "field");
  // @ts-expect-error The field accepts a plain object.
  resolveOptions<{ field?: { name: string } }, "field">(undefined, "field");
  // @ts-expect-error One member of the field accepts a plain object.
  resolveOptions<{ field?: string | { name?: string } }, "field">("a", "field");
  // @ts-expect-error An unknown field accepts a plain object.
  resolveOptions<{ field?: unknown }, "field">("a", "field");
});
