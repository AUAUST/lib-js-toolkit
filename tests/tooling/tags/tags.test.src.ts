import { describe, expect, it } from "vitest";

// @debt source-only because the dist guard rejects tooling's transitive source imports (BL-6ae807)

import { native, relates } from "#tooling/tags";

function validate(declaration: ReturnType<typeof native>, body: string) {
  return declaration.schema?.["~standard"].validate(body);
}

describe("native", () => {
  it("accepts a modifier and a builtin path", () => {
    expect(validate(native(), "equal Array.prototype.map")).toStrictEqual({
      value: "equal Array.prototype.map",
    });
  });

  it("accepts an instance method with literal numbers", () => {
    const body = "nullsafe Array.prototype.fill(-1, 0, 2.5)";

    expect(validate(native(), body)).toStrictEqual({ value: body });
  });

  it.each([
    "Array.prototype.at()",
    "Array.prototype.at(index)",
    'Array.prototype.join("")',
    "Array.prototype.at(+1)",
    "Array.prototype.at(1.0)",
    "Math.max(1)",
  ])("rejects the arguments of %j", (path) => {
    expect(validate(native(), `equal ${path}`)).toHaveProperty("issues");
  });

  it("rejects a body without a modifier", () => {
    expect(validate(native(), "Array.prototype.map")).toHaveProperty("issues");
  });
});

describe("relates", () => {
  it("accepts a modifier and a qualified helper", () => {
    expect(validate(relates(), "specialises array.map")).toStrictEqual({
      value: "specialises array.map",
    });
  });

  it("rejects an unqualified helper", () => {
    expect(validate(relates(), "specialises map")).toHaveProperty("issues");
  });
});
