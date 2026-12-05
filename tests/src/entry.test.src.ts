import { expect, test } from "vitest";

import packageJson from "#package.json" with { type: "json" };

test("replaces compile time variables", () => {
  expect(__NAME__).toBe(packageJson.name);
  expect(__VERSION__).toBe(packageJson.version);
  expect(__LICENSE__).toBe(packageJson.license);
});
