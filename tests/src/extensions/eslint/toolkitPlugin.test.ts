import { parseForESLint } from "@typescript-eslint/parser";
import { Linter } from "eslint";
import { describe, expect, it, test } from "vitest";

import plugin, { type Rules } from "@auaust/toolkit/eslint";

const config = {
  files: ["**/*.ts"],
  languageOptions: {
    parser: { parseForESLint },
  },
  plugins: {
    toolkit: plugin,
  },
  rules: plugin.configs.preferences.rules,
} satisfies Linter.Config;

function fix(code: string): string {
  return new Linter().verifyAndFix(code, config, "file.ts").output;
}

function verify(code: string): Linter.LintMessage[] {
  return new Linter().verify(code, config, "file.ts");
}

function suggest(code: string): string[] {
  return verify(code).flatMap(({ suggestions = [] }) => {
    return suggestions.map(({ fix: { range, text } }) => {
      return `${code.slice(0, range[0])}${text}${code.slice(range[1])}`;
    });
  });
}

describe("toolkitPlugin", () => {
  it("reports each native by the rule of its global", () => {
    const ids = verify(
      "Math.max(1); structuredClone(a); RegExp.escape(b); Reflect.ownKeys(c);",
    ).map(({ ruleId }) => ruleId);

    const rules = {
      "toolkit/no-native-math": "error",
      "toolkit/no-native-structured-clone": "error",
      "toolkit/no-native-reg-exp": "error",
      "toolkit/no-native-reflect": "error",
    } satisfies Rules;

    expect(ids).toEqual(Object.keys(rules));
  });

  it("names the helper and its entry", () => {
    expect(verify("Math.max(1);")[0]?.message).toBe(
      "Use `max` of `@auaust/toolkit/math` instead of `Math.max`.",
    );
  });

  test.each([
    ["Math.min(1);", 'import { min } from "@auaust/toolkit/math";\n\nmin(1);'],
    [
      'import x from "x";\nglobalThis.Math["min"](...x);',
      'import x from "x";\nimport { min } from "@auaust/toolkit/math";\nmin(...x);',
    ],
    [
      'import { max } from "@auaust/toolkit/math";\nmax(Math.min(1));',
      'import { max, min } from "@auaust/toolkit/math";\nmax(min(1));',
    ],
    [
      'import type { min } from "@auaust/toolkit/math";\nMath.min(1);',
      'import type { min } from "@auaust/toolkit/math";\nimport { min as toolkitMin } from "@auaust/toolkit/math";\ntoolkitMin(1);',
    ],
    [
      '"use strict";\n/** Doc. */\nexport const x = [1].map(Math.abs);',
      '"use strict";\nimport { abs } from "@auaust/toolkit/math";\n\n/** Doc. */\nexport const x = [1].map(abs);',
    ],
    [
      "isNaN(x); Number.isNaN(x);",
      'import { isNaN as toolkitIsNaN } from "@auaust/toolkit/number";\n\nisNaN(x); toolkitIsNaN(x);',
    ],
    [
      "Math.random(); Reflect.apply(a, b, c);",
      'import { insecureRandom } from "@auaust/toolkit/random";\nimport { applyWith } from "@auaust/toolkit/function";\n\ninsecureRandom(); applyWith(a, b, c);',
    ],
  ])("fixes %j", (code, fixed) => {
    expect(fix(code)).toBe(fixed);
  });

  test.each([
    ['import { min as least } from "@auaust/toolkit/math";', "least"],
    ['import * as math from "@auaust/toolkit/math";', "math.min"],
    ['import { math } from "@auaust/toolkit";', "math.min"],
    ['import * as toolkit from "@auaust/toolkit";', "toolkit.math.min"],
  ])("reuses the import %j", (imports, name) => {
    expect(fix(`${imports}\nMath.min(1);`)).toBe(`${imports}\n${name}(1);`);
  });

  it("reuses a shorthand of the root entry", () => {
    const imports = 'import { n } from "@auaust/toolkit";';

    expect(fix(`${imports}\nNumber(x);`)).toBe(`${imports}\nn(x);`);
  });

  it("never refers to the file's own declaration of the name", () => {
    expect(fix("const min = 1;\nMath.min(min);")).toBe(
      'import { min as toolkitMin } from "@auaust/toolkit/math";\n\nconst min = 1;\ntoolkitMin(min);',
    );
  });

  it("leaves an import shadowed where the native stands", () => {
    const imports = 'import { min } from "@auaust/toolkit/math";';

    expect(fix(`${imports}\n(min) => Math.min(min);`)).toBe(
      'import { min, min as toolkitMin } from "@auaust/toolkit/math";\n(min) => toolkitMin(min);',
    );
  });

  test.each([
    "const Math = { max() {} }; Math.max();",
    "const x = { type: Number }",
    "new Number(x)",
    "new Boolean(x)",
    "items.filter(Boolean)",
    "Math.random = () => 0",
    "[1].map((x) => x)",
    "Math.PI",
  ])("reports nothing for %j", (code) => {
    expect(verify(code)).toEqual([]);
  });

  it("reports a destructured native without a replacement", () => {
    const [message, ...others] = verify("const { max } = Math; max(1);");

    expect(others).toEqual([]);
    expect(message?.ruleId).toBe("toolkit/no-native-math");
    expect(message?.fix).toBeUndefined();
    expect(message?.suggestions ?? []).toEqual([]);
  });

  test.each([
    [
      "Number()",
      'import { toNumber } from "@auaust/toolkit/number";\n\ntoNumber()',
    ],
    [
      "Promise.resolve<string>(x)",
      'import { toPromise } from "@auaust/toolkit/async";\n\ntoPromise<string>(x)',
    ],
    [
      "Object.getPrototypeOf(x)",
      'import { proto } from "@auaust/toolkit/object";\n\nproto(x)',
    ],
    [
      "structuredClone(x)",
      'import { clone } from "@auaust/toolkit/object";\n\nclone(x)',
    ],
  ])("only suggests a replacement for %j", (code, suggested) => {
    expect(fix(code)).toBe(code);
    expect(suggest(code)).toEqual([suggested]);
  });

  it("adds no import to a script", () => {
    const [message] = new Linter().verify(
      "Math.max(1);",
      {
        ...config,
        languageOptions: { sourceType: "script" },
      },
      "file.ts",
    );

    expect(message?.ruleId).toBe("toolkit/no-native-math");
    expect(message?.fix).toBeUndefined();
  });
});
