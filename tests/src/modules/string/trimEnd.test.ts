import { describe, expect, test } from "vitest";

import { trimEnd } from "@auaust/toolkit/string";

describe("trimEnd", () => {
  test("trims the end only", () => {
    expect(trimEnd("  a  ")).toBe("  a");
    expect(trimEnd("--a--", { chars: "-" })).toBe("--a");
  });

  test("accepts the characters alone", () => {
    expect(trimEnd("//a//", "/")).toBe("//a");
    expect(trimEnd("//a//", "/")).toBe(trimEnd("//a//", { chars: "/" }));
  });

  test("keeps a run inside the string, however long", () => {
    const inner = `${"-".repeat(100_000)}a`;

    expect(trimEnd(`${inner}--`, "-")).toBe(inner);
  });
});
