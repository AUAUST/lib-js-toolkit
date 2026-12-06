import { expect, test } from "vitest";

import { roundTo } from "@auaust/toolkit/math";

test("rounds to the nearest multiple of its step", () => {
  expect(roundTo(7, 5)).toBe(5);
  expect(roundTo(1.26, 0.5)).toBe(1.5);
});

test("gives the multiple nearest a decimal step's value", () => {
  expect(roundTo(0.3, 0.1)).toBe(0.3);
  expect(roundTo(1.3e-6, 1e-7)).toBe(1.3e-6);
  expect(roundTo(1.65e-6, 1.5e-7)).toBe(1.65e-6);
  expect(roundTo(-0.04, 0.1)).toBe(-0);
});

test("keeps the floating-point multiple of a non-decimal step", () => {
  expect(roundTo(0.7, 1 / 3)).toBe(2 * (1 / 3));
});

test("rejects a non-positive step", () => {
  expect(() => roundTo(1, 0)).toThrow(RangeError);
});
