import { expect, test } from "vitest";

import { isMultipleOf } from "@auaust/toolkit/number";

test("detects multiples", () => {
  expect(isMultipleOf(9, 3)).toBe(true);
  expect(isMultipleOf(10, 3)).toBe(false);
});

test("is false for infinities and NaN", () => {
  expect(isMultipleOf(Infinity, 2)).toBe(false);
  expect(isMultipleOf(NaN, 2)).toBe(false);
});

test("detects bigint multiples", () => {
  expect(isMultipleOf(9n, 3n)).toBe(true);
  expect(isMultipleOf(10n, 3n)).toBe(false);
  expect(isMultipleOf(0n, 0n)).toBe(false);
});

test("throws when mixing numbers and bigints", () => {
  // @ts-expect-error Mixing both types is refused.
  expect(() => isMultipleOf(9n, 3)).toThrow(TypeError);
  // @ts-expect-error Mixing both types is refused.
  expect(() => isMultipleOf(NaN, 3n)).toThrow(TypeError);
});
