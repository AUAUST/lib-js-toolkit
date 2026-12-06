import { describe, expect, test } from "vitest";

import { natural } from "@auaust/toolkit";

describe("natural", () => {
  test("orders digit runs by value and other characters by code unit", () => {
    const sorted = [
      "file10",
      "file2",
      "File3",
      "file02b",
      "file2a",
      "file",
    ].sort(natural);

    expect(sorted).toEqual([
      "File3",
      "file",
      "file2",
      "file2a",
      "file02b",
      "file10",
    ]);
  });

  test("ties equal strings and breaks equal values on leading zeros", () => {
    expect(natural("a1", "a1")).toBe(0);
    expect(natural("a1", "a01")).toBe(-1);
    expect(natural("a01b", "a1c")).toBe(-1);
    expect(natural("9".repeat(20), `1${"0".repeat(20)}`)).toBe(-1);
  });

  test("ranks strings before anything else, which ties", () => {
    const sorted = [1, "b", null, "a"].sort(natural);

    expect(sorted).toEqual(["a", "b", 1, null]);
    expect(natural(1, null)).toBe(0);
  });
});
