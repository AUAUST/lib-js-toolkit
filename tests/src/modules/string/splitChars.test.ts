import { expect, expectTypeOf, test } from "vitest";

import { chars, splitChars } from "@auaust/toolkit/string";

test("splits ascii characters", () => {
  expect(splitChars("abc")).toEqual(["a", "b", "c"]);
  expect(splitChars("")).toEqual([]);
  expectTypeOf(splitChars("abc")).toEqualTypeOf<string[]>();
});

test("keeps user-perceived characters whole", () => {
  const input = "e\u0301😀👩‍💻🇨🇭";
  const split = splitChars(input);

  expect(split).toEqual(["e\u0301", "😀", "👩‍💻", "🇨🇭"]);
  expect(split.join("")).toBe(input);
});

test("returns undefined for a nullish string", () => {
  expect(splitChars(null)).toBeUndefined();
  expectTypeOf(splitChars(null)).toEqualTypeOf<undefined>();
});

test("throws for a value that is not a string", () => {
  // @ts-expect-error Only strings are accepted.
  expect(() => splitChars(1)).toThrow(TypeError);
});

test("is aliased", () => {
  expect(chars).toBe(splitChars);
});
