import { describe, expect, test } from "vitest";

import { raw } from "@auaust/toolkit/string";

describe("raw", () => {
  test("is the native String.raw", () => {
    expect(raw).toBe(String.raw);
    expect(raw`a\n${1}`).toBe("a\\n1");
  });
});
