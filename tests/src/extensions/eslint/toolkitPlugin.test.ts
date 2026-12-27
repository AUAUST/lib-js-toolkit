import { parseForESLint } from "@typescript-eslint/parser";
import { Linter } from "eslint";
import ts from "typescript";
import { describe, expect, it, test, vi } from "vitest";

import * as toolkit from "@auaust/toolkit";
import plugin, { type Rules } from "@auaust/toolkit/eslint";
import { attempt } from "@auaust/toolkit/function";
import { isIterable } from "@auaust/toolkit/iterable";

const config = {
  files: ["**/*.ts"],
  languageOptions: {
    parser: { parseForESLint },
  },
  plugins: {
    toolkit: plugin,
  },
  rules: {
    ...plugin.configs.recommended.rules,
    ...plugin.configs.preferences.rules,
  },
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
      "Object.prototype.toString.call(x);",
      'import { getTag } from "@auaust/toolkit/object";\n\ngetTag(x);',
    ],
    [
      '"use strict";\n/** Doc. */\nexport const x = [1].map(Math.abs);',
      '"use strict";\nimport { abs } from "@auaust/toolkit/math";\n\n/** Doc. */\nexport const x = [1].map(abs);',
    ],
    [
      "raw(x); String.raw(x);",
      'import { raw as toolkitRaw } from "@auaust/toolkit/string";\n\nraw(x); toolkitRaw(x);',
    ],
    [
      "Math.random(); Object.seal(a);",
      'import { insecureRandom } from "@auaust/toolkit/random";\nimport { seal } from "@auaust/toolkit/object";\n\ninsecureRandom(); seal(a);',
    ],
    [
      'import x from "x"; // why\nMath.min(1);',
      'import x from "x"; // why\nimport { min } from "@auaust/toolkit/math";\nmin(1);',
    ],
    [
      "/** Doc. */\n// @ts-ignore\nexport const x = Math.min(1);",
      'import { min } from "@auaust/toolkit/math";\n\n/** Doc. */\n// @ts-ignore\nexport const x = min(1);',
    ],
    [
      '() => { return(Math)["min"]in x; };',
      'import { min } from "@auaust/toolkit/math";\n\n() => { return min in x; };',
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

    expect(suggest(`${imports}\nNumber(x);`)).toEqual([`${imports}\nn(x);`]);
  });

  it.each(["general", "errors"])(
    "takes no helper from the namespace of the flat entry %j",
    (entry) => {
      const imports = `import * as flat from "@auaust/toolkit/${entry}";`;

      expect(fix(`${imports}\nMath.min(1);`)).toBe(
        `${imports}\nimport { min } from "@auaust/toolkit/math";\nmin(1);`,
      );
    },
  );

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
    "[Math.max, ...Math.min] = [f]",
    "({ a: Math.max, b: Math.min = f } = o)",
    "[1].map((x) => x)",
    "Math.PI",
    'typeof Error.isError === "function"',
    "if (Object.hasOwn) {}",
    "while (a && !(b || Object.hasOwn)) {}",
    "for (; Object.hasOwn;) {}",
    "!!(Object.hasOwn as unknown)",
    "Object.hasOwn !== undefined",
    "null == Object?.hasOwn",
    "Object.groupBy ?? fallback",
    "Object.hasOwn?.(a, k)",
    "Object.prototype.toString.apply(x)",
    "Array.prototype.map.call(x, f)",
    "const Object = o; Object.prototype.toString.call(x)",
    "structuredClone?.(a)",
    "structuredClone(a, { transfer: [b] })",
    "items.map(structuredClone)",
  ])("reports nothing for %j", (code) => {
    expect(verify(code)).toEqual([]);
  });

  test.each([
    ["Object.hasOwn ? Object.hasOwn(a, k) : other(a, k)", 16],
    ["if (Object.hasOwn(a, k)) {}", 4],
    ["!Number.isNaN(x)", 1],
    ["Math.max(a, b) || c", 0],
    ["a && Object.keys", 5],
    ["if (a ?? Object.keys) {}", 9],
    ["Object.keys === other", 0],
  ])("reports only the use of a native in %j", (code, offset) => {
    expect(verify(code).map(({ column }) => column - 1)).toEqual([offset]);
  });

  test.each([
    "new Map(Object.entries(x));",
    "Object.keys(x);",
    "Object.values(x);",
    "Object.hasOwn(x, 'a');",
    "Number.isInteger(x);",
  ])("only suggests a helper typing more than the native in %j", (code) => {
    const [message] = verify(code);

    expect(message?.fix).toBeUndefined();
    expect(message?.suggestions).toHaveLength(1);
  });

  test.each([
    ["Promise.all([a, 1]);", false],
    ["Promise.all([b ? 'x' : c]);", false],
    ["Promise.all([...[1]]);", false],
    ["Promise.all([a(1), b]);", true],
    ["Promise.all(xs.map(f));", true],
    ["Promise.resolve(1);", true],
  ])("fixes %j unless a literal turns constant: %j", (code, isFixed) => {
    expect(verify(code)[0]?.fix !== undefined).toBe(isFixed);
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
      "Object.prototype.toString.call()",
      'import { getTag } from "@auaust/toolkit/object";\n\ngetTag()',
    ],
    [
      "Object.prototype.toString.call(...x)",
      'import { getTag } from "@auaust/toolkit/object";\n\ngetTag(...x)',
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

  it("groups each rule written by hand in its pack", () => {
    const { preferences, recommended } = plugin.configs;

    const rules = {
      "toolkit/no-bare-resolver": "error",
      "toolkit/no-immediate-factory-call": "error",
      "toolkit/no-redundant-conversion": "error",
      "toolkit/no-redundant-to-promise": "error",
      "toolkit/no-verbose-composition": "error",
      "toolkit/no-wasted-list": "error",
    } satisfies Rules;

    expect(recommended.rules).toEqual(rules);

    for (const rule of Object.keys(rules)) {
      expect(preferences.rules).not.toHaveProperty(rule);
    }

    expect(preferences.rules).toMatchObject({
      "toolkit/prefer-get-or-set": "error",
      "toolkit/prefer-is-error": "error",
      "toolkit/prefer-negate": "error",
      "toolkit/prefer-root-import": "error",
      "toolkit/prefer-sleep": "error",
      "toolkit/prefer-to-deduplicated": "error",
      "toolkit/prefer-type-guard": "error",
    } satisfies Rules);
  });

  describe("preferences-type-checked", () => {
    const directory = import.meta.dirname;
    const file = `${directory}/typed.ts`;

    const options: ts.CompilerOptions = {
      lib: ["lib.esnext.d.ts", "lib.dom.d.ts"],
      strict: true,
      types: [],
    };

    const host = ts.createCompilerHost(options, true);
    const libraries = new Map<string, ts.SourceFile | undefined>();

    function parseTyped(
      code: string,
      parserOptions: { readonly overrides?: ts.CompilerOptions },
    ) {
      const program = ts.createProgram(
        [file],
        {
          ...options,
          ...parserOptions.overrides,
        },
        {
          ...host,
          fileExists: (name) => {
            return name === file || host.fileExists(name);
          },
          getSourceFile(name, target) {
            if (name === file) {
              return ts.createSourceFile(name, code, target, true);
            }

            if (!libraries.has(name)) {
              libraries.set(name, host.getSourceFile(name, target));
            }

            return libraries.get(name);
          },
        },
      );

      return parseForESLint(code, { ...parserOptions, programs: [program] });
    }

    const typed = {
      ...config,
      languageOptions: {
        parser: { parseForESLint: parseTyped },
      },
      rules: plugin.configs["preferences-type-checked"].rules,
    } satisfies Linter.Config;

    function verifyTyped(
      code: string,
      overrides: ts.CompilerOptions = {},
    ): Linter.LintMessage[] {
      const parserOptions = { overrides };

      return new Linter({ cwd: directory }).verify(
        code,
        {
          ...typed,
          languageOptions: { ...typed.languageOptions, parserOptions },
        },
        file,
      );
    }

    function fixTyped(code: string): string {
      return new Linter({ cwd: directory }).verifyAndFix(code, typed, file)
        .output;
    }

    const declarations = `
declare const input: string[] | undefined;
declare const text: string | null;
declare const count: number;
declare const format: (item: string) => string;
declare const context: object;
declare const lists: string[][];
declare const pair: [string, string];
declare const record: Record<string, string>;
declare const toKind: (item: string) => Kind;
interface Kind { kind: "a" }
declare const user: { names: string[]; name: string } | undefined;
class Own { map(fn: () => void) {} }
`;

    const imported = (helper: string, entry: string) => {
      return `import { ${helper} } from "@auaust/toolkit/${entry}";\n\n`;
    };

    test.each([
      ["input?.map((item) => item);", "map(input, (item) => item);", "array"],
      ["input?.map(format);", "map(input, format);", "array"],
      [
        "input?.forEach((item, i) => {});",
        "forEach(input, (item, i) => {});",
        "array",
      ],
      [
        "input?.includes(\n  context,\n);",
        "includes(input,\n  context,\n);",
        "array",
      ],
      ["input?.at(-1);", "last(input);", "array"],
      ["input?.at(0,);", "first(input);", "array"],
      ["text?.trim();", "trim(text);", "string"],
      ["(text ?? null)?.trim();", "trim((text ?? null));", "string"],
      ["typeof(count).toFixed(2);", "typeof toFixed((count), 2);", "number"],
      ["count.toFixed(2).length;", "toFixed(count, 2).length;", "number"],
      ["user!.names.map(format);", "map(user!.names, format);", "array"],
      ["if (user!.name.trim()) {}", "if (trim(user!.name)) {}", "string"],
      ["(text?.trim() ?? '').length;", "(trim(text) ?? '').length;", "string"],
      [
        "const kinds: Kind[] = user!.names.map(toKind);",
        "const kinds: Kind[] = map(user!.names, toKind);",
        "array",
      ],
    ])("fixes %j", (code, fixed, entry) => {
      const helper = /(\w+)\(/u.exec(fixed)?.[1] ?? "";

      expect(fixTyped(`${declarations}${code}`)).toBe(
        `\n${imported(helper, entry)}${declarations.slice(1)}${fixed}`,
      );
    });

    test.each([
      [
        "input?.map((item, index, all) => all);",
        "map(input, (item, index, all) => all);",
      ],
      ["input?.map(format, context);", "map(input, format, context);"],
      ["input?.map(format as any);", "map(input, format as any);"],
      ["input?.forEach(console.log);", "forEach(input, console.log);"],
      ["input?.map<string>((item) => item);", "map(input, (item) => item);"],
      ["input?.at(input.length);", "at(input, input.length);"],
      ["input?.at(/* last */ -1);", "last(input);"],
      ["input!.at(-1);", "last(input!);"],
      ["input!.at(1);", "at(input!, 1);"],
      ["input!.at(0, 1);", "at(input!, 0, 1);"],
      ["input!.at(count);", "at(input!, count);"],
      ["input /* why */?.map(format);", "map(input, format);"],
      ["text?.trim().length;", "trim(text)?.length;"],
      ["text?.trim()![0];", "trim(text)!?.[0];"],
      ["user?.names.includes('a');", "includes(user?.names, 'a');"],
      ["format.call(context, 'a');", "callWith(format, context, 'a');"],
      ["lists[0].map(format);", "map(lists[0], format);"],
      ["record.key.trim();", "trim(record.key);"],
      ["['a'].join();", "join(['a']);"],
      ["pair.map(format);", "map(pair, format);"],
      ["[1].values().map(String);", "map([1].values(), String);"],
      [
        "(input as readonly string[]).indexOf('a');",
        "indexOf((input as readonly string[]), 'a');",
      ],
      [
        "(input as readonly string[]).join();",
        "join((input as readonly string[]));",
      ],
      [
        "(count as number | undefined)?.toFixed();",
        "toFixed((count as number | undefined));",
      ],
    ])("only suggests a replacement for %j", (code, suggested) => {
      const source = `${declarations}${code}`;
      const messages = verifyTyped(source);

      expect(messages).toHaveLength(1);
      expect(messages[0]?.fix).toBeUndefined();

      const [suggestion] = messages[0]?.suggestions ?? [];

      const {
        range: [start, end],
        text,
      } = suggestion.fix;

      expect(`${source.slice(0, start)}${text}${source.slice(end)}`).toMatch(
        new RegExp(String.raw`\n${RegExp.escape(suggested)}$`, "u"),
      );
    });

    test.each([
      "if (text?.startsWith('-') === true) {}",
      "while (text?.startsWith('-')) {}",
      "text?.startsWith('-') && text.length;",
      "text?.trim() === undefined || text.length;",
      "text?.toLowerCase() === 'a' ? text : '';",
      "const isFlag = text?.startsWith('-'); if (isFlag) {}",
      "if (user!.names.every((name): name is 'a' => name === 'a')) {}",
      "const kinds: Kind[] = user!.names.map(() => ({ kind: 'a' }));",
      "user!.names.filter((name): name is 'a' => name === 'a');",
      "[...lists, undefined].filter((list) => list !== undefined);",
      "const kinds: Kind[] | undefined = input?.map(() => ({ kind: 'a' }));",
    ])("only suggests a replacement losing types in %j", (code) => {
      const messages = verifyTyped(`${declarations}${code}`);

      expect(messages).toHaveLength(1);
      expect(messages[0]?.fix).toBeUndefined();
      expect(messages[0]?.suggestions).toHaveLength(1);
    });

    it("fixes no call on what may be nullish without strict types", () => {
      const code = `${declarations}user!.name.trim();`;

      const [message] = verifyTyped(code, { strict: false });

      expect(message?.fix).toBeUndefined();
      expect(message?.suggestions).toHaveLength(1);
    });

    test.each([
      "new Own().map(() => {});",
      "(input as any)?.map(format);",
      "new Date().toString();",
      "[1].toString();",
      "'text'.at(-1);",
      "([] as ConcatArray<string>).join();",
      "new Uint8Array(2).at(-1);",
      "context.toString();",
      "Object.prototype.toString.call(count);",
      "const { slice } = Array.prototype; slice.call([1]);",
      "(input as string[] | Own).map(() => '');",
      "(input as string[] | string).includes('a');",
      "f(input!.map);",
      "user!.name.replaceAll('a', '_');",
      "user!.name.replaceAll('a', (match) => match);",
      "user!.name.normalize('NFC');",
      "class Items extends Array<string> { map() { return super.map(format) as any; } }",
      'import * as self from "./typed"; export const run = () => {}; self.run();',
    ])("reports nothing for %j", (code) => {
      expect(verifyTyped(`${declarations}${code}`)).toEqual([]);
    });

    it("reports each method by the rule of its global", () => {
      const ids = verifyTyped(
        `${declarations}input?.at(0); text?.trim(); count.toFixed(); format.call(0, ""); [1].values().some(Boolean); context.propertyIsEnumerable("a");`,
      ).map(({ ruleId }) => ruleId);

      const rules = {
        "toolkit/no-native-array-methods": "error",
        "toolkit/no-native-string-methods": "error",
        "toolkit/no-native-number-methods": "error",
        "toolkit/no-native-function-methods": "error",
        "toolkit/no-native-iterator-methods": "error",
        "toolkit/no-native-object-methods": "error",
      } satisfies Rules;

      expect(ids).toEqual(Object.keys(rules));

      expect(plugin.configs["preferences-type-checked"].rules).toEqual({
        ...rules,
        "toolkit/prefer-negated-guard": "error",
      } satisfies Rules);
    });

    describe("prefer-negated-guard", () => {
      const guarding = (type: string) => {
        return `<T extends string | null>(x: ${type}) => !isString(x);`;
      };

      it.each(["string | number", "'a' | null"])(
        "only suggests the negated guard on %j",
        (type) => {
          const [message, ...others] = verifyTyped(
            `import { isString } from "@auaust/toolkit/guard";\n${guarding(type)}`,
          );

          expect(others).toEqual([]);
          expect(message?.fix).toBeUndefined();

          expect(message?.suggestions?.[0]?.fix.text).toBe(
            `import { isNotString } from "@auaust/toolkit/guard";\n${guarding(type).replace("!isString", "isNotString")}`,
          );
        },
      );

      test.each([
        ["{ isString }", guarding("unknown")],
        ["{ isString }", guarding("any")],
        ["{ isString }", guarding("string")],
        ["{ isString }", guarding("boolean")],
        ["{ isString }", guarding("T")],
        ["{ isString }", guarding("T | undefined")],
        ["{ isString }", "(x: [string | number]) => !isString(...x);"],
        ["{ isPlainObject }", "(x: string | object) => !isPlainObject(x);"],
        [
          "{ isNumber }",
          `declare const isString: (x: unknown) => boolean; ${guarding("string | number")}`,
        ],
      ])("reports nothing with the import %j for %j", (names, code) => {
        expect(
          verifyTyped(`import ${names} from "@auaust/toolkit/guard";\n${code}`),
        ).toEqual([]);
      });
    });

    it("needs type information, unlike the other packs", () => {
      expect(() => {
        new Linter().verify(
          "input?.map(format);",
          { ...config, rules: typed.rules },
          "file.ts",
        );
      }).toThrow("needs type information");

      expect(verify("input?.map(format);")).toEqual([]);
    });
  });

  describe("prefer-sleep", () => {
    const imports = 'import { sleep } from "@auaust/toolkit/async";';

    test.each([
      ["new Promise<void>((resolve) => setTimeout(resolve, 5))", "sleep(5)"],
      [
        "new Promise((done, _) => { setTimeout(done, 1_000,); })",
        "sleep(1_000)",
      ],
      ["new Promise(function (r) { window.setTimeout(r, 0); })", "sleep(0)"],
      ["new Promise((resolve) => setTimeout(() => resolve(), 5))", "sleep(5)"],
      [
        "new Promise((resolve) => setTimeout(() => { resolve(); }, 5))",
        "sleep(5)",
      ],
      [
        "new Promise((resolve) => setTimeout(function () { resolve(); }, 5))",
        "sleep(5)",
      ],
    ])("fixes %j", (code, fixed) => {
      expect(fix(`await ${code};`)).toBe(`${imports}\n\nawait ${fixed};`);
    });

    test.each([
      ["new Promise((resolve) => setTimeout(resolve, delay))", "sleep(delay)"],
      [
        "new Promise((resolve) => setTimeout(resolve, (a, b)))",
        "sleep((a, b))",
      ],
      ["new Promise((resolve) => setTimeout(resolve, -1))", "sleep(-1)"],
      [
        "new Promise((resolve) => setTimeout(resolve, 2147483648))",
        "sleep(2147483648)",
      ],
      ["new Promise((resolve) => setTimeout(resolve))", "sleep(0)"],
      ["new Promise<string>((resolve) => setTimeout(resolve, 5))", "sleep(5)"],
      ["new Promise((resolve) => setTimeout(resolve, /* ms */ 5))", "sleep(5)"],
    ])("only suggests a replacement for %j", (code, suggested) => {
      expect(fix(code)).toBe(code);
      expect(suggest(code)).toEqual([`${imports}\n\n${suggested}`]);
    });

    test.each([
      "new Promise((resolve, reject) => setTimeout(reject, 5))",
      "new Promise((resolve, reject) => { setTimeout(resolve, 5); on(reject); })",
      "new Promise((resolve) => { timer = setTimeout(resolve, 5); })",
      "new Promise((resolve) => setTimeout(resolve, 5, value))",
      "new Promise((resolve) => setTimeout(() => resolve(value), 5))",
      "new Promise((resolve) => setTimeout(() => { log(); resolve(); }, 5))",
      "new Promise((resolve) => setTimeout(async () => resolve(), 5))",
      "new Promise((resolve, reject) => setTimeout(() => reject(), 5))",
      "new Promise((resolve) => setTimeout((resolve) => resolve(), 5))",
      "new Promise((resolve) => setTimeout(resolve, wait(resolve)))",
      "new Promise(async (resolve) => setTimeout(resolve, await delay))",
      "new Promise((resolve) => setTimeout(other, 5))",
      "const setTimeout = f; new Promise((resolve) => setTimeout(resolve, 5))",
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });
  });

  describe("no-redundant-to-promise", () => {
    const imports = 'import { toPromise } from "@auaust/toolkit/async";\n';

    test.each([
      ["await toPromise(x);", "await x;"],
      ["await toPromise(a ?? b);", "await (a ?? b);"],
      ["await toPromise((a, b),);", "await (a, b);"],
      ["await(toPromise)(x);", "await(x);"],
      ["await toPromise(x);\nawait toPromise(y);", "await x;\nawait y;"],
      ["await toPromise(await toPromise(x));", "await await x;"],
      ["await toPromise(toPromise(x));", "await x;"],
    ])("fixes %j", (code, fixed) => {
      expect(fix(`${imports}\n${code}`)).toBe(fixed);
    });

    test.each([
      ['import { awaitable as wrap } from "@auaust/toolkit/async";', "wrap"],
      ['import * as async from "@auaust/toolkit/async";', "async.toPromise"],
      ['import { async } from "@auaust/toolkit";', 'async["awaitable"]'],
      [
        'import * as toolkit from "@auaust/toolkit";',
        "toolkit.async.toPromise",
      ],
    ])("recognises the import %j", (statement, name) => {
      expect(fix(`import "x";\n${statement}\n\nawait ${name}(x);`)).toBe(
        'import "x";\n\nawait x;',
      );
    });

    test.each([
      ["{ toPromise, sleep }", "{ sleep }"],
      ["{ sleep, toPromise }", "{ sleep }"],
      ["{\n  sleep,\n  toPromise,\n}", "{\n  sleep,\n}"],
    ])("keeps the rest of the import %j", (specifiers, kept) => {
      expect(
        fix(
          `import ${specifiers} from "@auaust/toolkit/async";\nawait toPromise(x);`,
        ),
      ).toBe(`import ${kept} from "@auaust/toolkit/async";\nawait x;`);
    });

    it("keeps an import still used", () => {
      expect(fix(`${imports}await toPromise(x);\nf(toPromise);`)).toBe(
        `${imports}await x;\nf(toPromise);`,
      );
    });

    it("keeps an import another fix comes to use", () => {
      const output = fix(
        `${imports}await toPromise(x);\nf(Promise.resolve(y));`,
      );

      expect(output).toBe(
        'import { toPromise } from "@auaust/toolkit/async";\n\nawait x;\nf(toPromise(y));',
      );
    });

    test.each([
      ["await toPromise<string>(x);", "await x;"],
      ["await toPromise(/* why */ x);", "await x;"],
    ])("only suggests a replacement for %j", (code, suggested) => {
      expect(fix(`${imports}${code}`)).toBe(`${imports}${code}`);
      expect(suggest(`${imports}${code}`)).toEqual([suggested]);
    });

    test.each([
      `${imports}const promise = toPromise(x);\nawait promise;`,
      `${imports}await toPromise(...x);`,
      `${imports}(toPromise) => { f(async () => await toPromise(x)); }`,
      "function toPromise(x) {}\nawait toPromise(x);",
      'import { toPromise } from "./own";\nawait toPromise(x);',
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });
  });

  describe("no-immediate-factory-call", () => {
    const from = (names: string, entry = "predicate") => {
      return `import { ${names} } from "@auaust/toolkit/${entry}";\n`;
    };

    const throwing = from("thrower", "function");

    test.each([
      [`${throwing}thrower(TypeError, "x")();`, 'throw new TypeError("x");'],
      [`${throwing}if (x) thrower(E)();`, "if (x) throw new E();"],
      [
        `${from("thrower, call", "function")}thrower(pick(), call(f), /* why */ a)();`,
        `${from("call", "function")}throw new (pick())(call(f), /* why */ a);`,
      ],
      [
        `${throwing}if (x) thrower(E)();\nthrower(F, a)();`,
        "if (x) throw new E();\nthrow new F(a);",
      ],
      [
        `${throwing}thrower(E, () => { thrower(F)(); })();`,
        "throw new E(() => { throw new F(); });",
      ],
      [
        `${throwing}if (x) thrower(E)();\nif (y) thrower(F)();\nf(thrower(E));`,
        `${throwing}if (x) throw new E();\nif (y) throw new F();\nf(thrower(E));`,
      ],
      [
        `${throwing}if (x) thrower(E)();\nthrower(F /* why */)();`,
        `${throwing}if (x) throw new E();\nthrower(F /* why */)();`,
      ],
    ])("fixes %j", (code, fixed) => {
      expect(fix(code)).toBe(fixed);
    });

    const failing = from("fail", "function");

    test.each([
      [`${throwing}value ?? thrower(E)();`, `${failing}value ?? fail(E);`],
      [`${throwing}thrower(E, a)(b());`, "throw new E(a);"],
      [`${throwing}thrower(E, /* why */)();`, "throw new E();"],
      [`${throwing}thrower<[string]>(E, a)();`, "throw new E(a);"],
      [
        `${from("between")}between(1, 5)(x);`,
        `${from("isBetween", "number")}isBetween(x, 1, 5);`,
      ],
      [`${from("negate")}negate(f)(a, ...b);`, "!f(a, ...b);"],
      [
        `${from("not")}not((x) => x)(a).valueOf();`,
        "(!((x) => x)(a)).valueOf();",
      ],
      [
        `${from("instanceOf")}() => instanceOf(C)({});`,
        "() => ({}) instanceof C;",
      ],
      [`${from("greaterThan")}!greaterThan(a)(b);`, "!(b > a);"],
      [`${from("gte")}gte(a ? 1 : 2)(b);`, "b >= (a ? 1 : 2);"],
      [`${from("lessThan")}lessThan(a)(b);`, "b < a;"],
      [`${from("lessThanOrEqual")}lessThanOrEqual(a)(b);`, "b <= a;"],
    ])("only suggests a replacement for %j", (code, suggested) => {
      expect(fix(code)).toBe(code);
      expect(suggest(code)).toEqual([suggested]);
    });

    it("tells that `fail` leaves the arguments of the second call out", () => {
      const [message] = verify(`${throwing}value ?? thrower(E)(log());`);

      expect(message?.suggestions?.[0]?.desc).toContain(
        "evaluates no argument of the second call",
      );
    });

    it("keeps the import of a helper the moved code uses", () => {
      const array = from("last", "array");

      expect(
        suggest(`${array}${from("lessThan")}lessThan(2)(last(items));`),
      ).toEqual([`${array}last(items) < 2;`]);
    });

    test.each([
      `${from("between", "string")}between(1, 5)(x);`,
      `${from("between")}const inRange = between(1, 5);`,
      `${from("between")}between(...bounds)(x);`,
      `${from("greaterThan")}greaterThan(a)?.(b);`,
      `${from("once", "function")}once(f)();`,
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });
  });

  describe("no-verbose-composition", () => {
    const from = (names: string, entry: string) => {
      return `import { ${names} } from "@auaust/toolkit/${entry}";\n`;
    };

    const attempting = from("attempt", "function");
    const trying = from("tryCall", "function");

    test.each([
      [`${attempting}attempt(f, a).result;`, `${trying}tryCall(f, a);`],
      [
        `${attempting}for (const x of (attempt<F>(f))["result"]);`,
        `${trying}for (const x of (tryCall<F>(f)));`,
      ],
      [
        `${attempting}attempt(attempt(f).result).result;`,
        `${trying}tryCall(tryCall(f));`,
      ],
      [
        `${attempting}attempt(f).result;\nattempt(g).error;`,
        `${from("attempt, tryCall", "function")}tryCall(f);\nattempt(g).error;`,
      ],
      [
        `${from("attempt, tryCall", "function")}attempt(f).result;\nattempt(g).result;`,
        `${trying}tryCall(f);\ntryCall(g);`,
      ],
      [
        `${attempting}attempt(f).result;\nattempt(g).result;\nattempt(h).result;`,
        `${trying}tryCall(f);\ntryCall(g);\ntryCall(h);`,
      ],
      [
        `${attempting}attempt(() => attempt(f).result).result;`,
        `${trying}tryCall(() => tryCall(f));`,
      ],
      [
        `import * as fn from "@auaust/toolkit/function";\n${from("attempt, tryCall", "function")}attempt(f).result;\n(tryCall) => attempt(g).result;`,
        `import * as fn from "@auaust/toolkit/function";\n${trying}tryCall(f);\n(tryCall) => fn.tryCall(g);`,
      ],
      [
        `${from("call, attempt, tryCall as run", "function")}call(attempt(f).result);`,
        `${from("call, tryCall as run", "function")}call(run(f));`,
      ],
      [
        'import * as fn from "@auaust/toolkit/function";\nfn.attempt(f).result;',
        'import * as fn from "@auaust/toolkit/function";\nfn.tryCall(f);',
      ],
    ])("fixes %j", (code, fixed) => {
      expect(fix(code)).toBe(fixed);
    });

    const testing = from("isObject, isFunction", "guard");
    const containing = from("isContainer", "guard");
    const resolving = from("isCallable, call", "function");

    test.each([
      [`${attempting}attempt(f) /* why */.result;`, `${trying}tryCall(f);`],
      [`${attempting}attempt(f).result();`, `${trying}tryCall(f)();`],
      [`${attempting}attempt(f).result!();`, `${trying}tryCall(f)!();`],
      [
        `${testing}isObject(x) || isFunction(x) || y;`,
        `${containing}isContainer(x) || y;`,
      ],
      [
        `${testing}y || isFunction(x) || (isObject(x));`,
        `${containing}y || isContainer(x);`,
      ],
      [
        `${from("isObject, isFunction", "guard")}isObject(x) || isFunction(x);`,
        `${containing}isContainer(x);`,
      ],
      [
        `${from("isObject, isFunction, isString", "guard")}isObject(x) || isFunction(x) || isString(x);`,
        `${from("isContainer, isString", "guard")}isContainer(x) || isString(x);`,
      ],
      [
        `${resolving}isCallable(x) ? call(x) : x;`,
        `${from("value", "general")}value(x);`,
      ],
      [
        `${from("empty", "general")}() => { return!empty(x()) };`,
        `${from("filled", "general")}() => { return filled(x()) };`,
      ],
      [
        'import { empty } from "@auaust/toolkit";\n!empty(x);',
        'import { filled } from "@auaust/toolkit";\nfilled(x);',
      ],
    ])("only suggests a replacement for %j", (code, suggested) => {
      expect(fix(code)).toBe(code);
      expect(suggest(code)).toEqual([suggested]);
    });

    test.each([
      `${attempting}attempt(f)?.result;`,
      `${attempting}attempt(f).error;`,
      `${attempting}attempt(f)[result];`,
      `${attempting}delete attempt(f).result;`,
      `${testing}isObject(a) || isFunction(b);`,
      `${testing}isObject(a()) || isFunction(a());`,
      `${testing}isObject(x) && isFunction(x);`,
      `${testing}isObject(x) || y || isFunction(x);`,
      `${resolving}isCallable(x) ? call(x) : y;`,
      `${resolving}isCallable(x) ? call(x, a) : x;`,
      "const empty = (x) => !x;\n!empty(x);",
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });
  });

  describe("no-wasted-list", () => {
    const from = (names: string, entry = "array") => {
      return `import { ${names} } from "@auaust/toolkit/${entry}";\n`;
    };

    const filtering = from("filter");
    const guarding = from("isNotUndefined", "guard");

    test.each([
      [
        `${from("filter, first")}first(filter(items, f));`,
        `${from("find")}find(items, f);`,
      ],
      ...["> 0", "!== 0", ">= 1"].map((test) => {
        return [
          `${filtering}if (filter(items, f).length ${test}) {}`,
          `${from("some")}if (some(items, f)) {}`,
        ];
      }),
      ...["=== 0", "< 1"].map((test) => {
        return [
          `${filtering}(filter(items, f)["length"] ${test}).valueOf();`,
          `${from("some")}(!some(items, f)).valueOf();`,
        ];
      }),
      [
        `${from("filter, map")}${guarding}filter(map(items, f), isNotUndefined);`,
        `${from("filterMap")}filterMap(items, f);`,
      ],
      [
        `${from("filter, first, map")}${guarding}first(filter(map(items, f), isNotUndefined));`,
        `${from("find, map")}${guarding}find(map(items, f), isNotUndefined);`,
      ],
    ])("only suggests a replacement for %j", (code, suggested) => {
      expect(fix(code)).toBe(code);
      expect(suggest(code)).toEqual([suggested]);
    });

    test.each([
      `${filtering}filter(items, f).length > 1;`,
      `${filtering}filter(items, f).length;`,
      `${from("filter, first", "iterable")}first(filter(items, f));`,
      `${from("filter, map")}${from("isNotNullish", "guard")}filter(map(items, f), isNotNullish);`,
      `${from("filter, map")}${guarding}filter(map(items, "at", 0), isNotUndefined);`,
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });
  });

  describe("no-bare-resolver", () => {
    const from = (names: string, entry = "array") => {
      return `import { ${names} } from "@auaust/toolkit/${entry}";\n`;
    };

    const valuing = from("value", "general");
    const calling = from("call", "function");

    test.each([
      [`${from("map")}${valuing}map(inputs, `, "value", ");"],
      [`${from("map", "iterable")}${valuing}map(inputs, `, "value", ");"],
      [`${valuing}inputs.map(`, "value", ");"],
      [`${calling}inputs?.forEach(`, "call", ");"],
      [
        'import * as toolkit from "@auaust/toolkit";\ntoolkit.array.some(inputs, ',
        "toolkit.function.tryCallAsync",
        ");",
      ],
      [`${from("from")}${valuing}from(inputs, `, "value", ");"],
      [
        `${from("filterMap")}${calling}${from("isFunction", "guard")}filterMap(inputs, isFunction, `,
        "call",
        ");",
      ],
      [`${from("filterMap")}${valuing}filterMap(inputs, `, "value", ", f);"],
    ])(
      "only suggests passing the item alone in %j%s%s",
      (before, name, after) => {
        const code = `${before}${name}${after}`;

        expect(fix(code)).toBe(code);

        expect(suggest(code)).toEqual([
          `${before}(item) => ${name}(item)${after}`,
        ]);
      },
    );

    test.each(
      (["array", "iterable"] as const).flatMap((entry) => {
        return Object.entries(toolkit[entry]).map(([name, helper]) => {
          return [
            entry,
            name,
            helper as (...args: unknown[]) => unknown,
          ] as const;
        });
      }),
    )("reports %s's `%s` when it passes the index", (entry, name, helper) => {
      const callback = vi.fn((..._args: unknown[]) => "a");

      attempt(() => {
        const result = helper(["a"], callback);

        return isIterable(result) && [...result];
      });

      const isIndexed = callback.mock.calls.some(([, index]) => index === 0);

      const ids = verify(
        `import * as helpers from "@auaust/toolkit/${entry}";\n${valuing}helpers.${name}(inputs, value);`,
      ).map(({ ruleId }) => ruleId);

      expect(ids.includes("toolkit/no-bare-resolver")).toBe(isIndexed);
    });

    it("names the parameter as nothing in scope", () => {
      const code = `${valuing}items.map((item) => item.map(value));`;

      expect(suggest(code)).toEqual([
        `${valuing}items.map((item) => item.map((item2) => value(item2)));`,
      ]);
    });

    test.each([
      `${from("sortBy")}${valuing}sortBy(inputs, value);`,
      `${from("map")}${valuing}map(inputs, (input) => value(input));`,
      `${from("map")}${valuing}map(value, f);`,
      `${from("map")}${valuing}map(...inputs, value);`,
      `${from("map")}${from("isString", "guard")}map(inputs, isString);`,
      `import { array, value } from "@auaust/toolkit";\narray.map(value);`,
      `${valuing}pipe(value);`,
      `${from("map")}const value = (f) => f();\nmap(inputs, value);`,
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });

    it("leaves the native `from` to its own rule", () => {
      const ids = verify(`${valuing}Array.from(inputs, value);`).map(
        ({ ruleId }) => ruleId,
      );

      expect(ids).toEqual(["toolkit/no-native-array"]);
    });
  });

  describe("no-redundant-conversion", () => {
    const from = (names: string, entry = "array") => {
      return `import { ${names} } from "@auaust/toolkit/${entry}";\n`;
    };

    const lazy = (names: string) => from(names, "iterable");

    test.each([
      [
        `${from("toArray")}${lazy("map")}toArray(map(set, f));`,
        `${from("map as toolkitMap")}toolkitMap(set, f);`,
      ],
      [
        `${lazy("filter")}x = [...filter(set, f)];`,
        `${from("filter as toolkitFilter")}x = toolkitFilter(set, f);`,
      ],
      [
        `${from("from")}${lazy("concat")}from(concat(a, set));`,
        `${from("assemble")}assemble(a, set);`,
      ],
      [
        `${from("toArray")}${lazy("concat")}toArray(concat(a, set));`,
        `${from("assemble")}assemble(a, set);`,
      ],
      [
        `${from("sort")}sort([...items], compare);`,
        `${from("toSorted")}toSorted(items, compare);`,
      ],
      [
        `${from("from, reverse")}reverse(from(items));`,
        `${from("toReversed")}toReversed(items);`,
      ],
      [
        `${from("sort")}${lazy("map")}sort([...map(set, f)]);`,
        `${from("sort, map as toolkitMap")}sort(toolkitMap(set, f));`,
      ],
    ])("only suggests a replacement for %j", (code, suggested) => {
      expect(fix(code)).toBe(code);
      expect(suggest(code)).toEqual([suggested]);
    });

    test.each([
      `${from("toArray")}${lazy("chunk")}toArray(chunk(set, 2));`,
      `${lazy("flat")}[...flat(sets)];`,
      `${from("from")}${lazy("flatMap")}from(flatMap(items, f));`,
      `${from("toArray")}${lazy("duplicates")}toArray(duplicates(set));`,
      `${lazy("map")}[...map(a, f), b];`,
      `${from("from")}${lazy("map")}from(map(a, f), g);`,
      `${from("map, toArray")}toArray(map(items, f));`,
      `${from("sort")}sort(items);`,
      `${from("sort")}sort([...a, ...b]);`,
      `${from("sort, toArray")}sort(toArray(items));`,
      `${from("from, sort")}sort(from(new Set(a)));`,
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });

    it("leaves a spread new `Set` to its own rule", () => {
      const ids = verify(`${from("sort")}sort([...new Set(a)]);`).map(
        ({ ruleId }) => ruleId,
      );

      expect(ids).toEqual(["toolkit/prefer-to-deduplicated"]);
    });
  });

  describe("prefer-type-guard", () => {
    const from = (name: string) => {
      return `import { ${name} } from "@auaust/toolkit/guard";\n\n`;
    };

    const declared = "let x, a;\n";

    test.each([
      ['typeof a.b === "string"', "isString(a.b)", "isString"],
      ['"string" === typeof x', "isString(x)", "isString"],
      ['typeof x !== "number"', "!isNumber(x)", "isNumber"],
      ['typeof x != "bigint"', "!isBigInt(x)", "isBigInt"],
      ['typeof (x, a) == "undefined"', "isUndefined((x, a))", "isUndefined"],
    ])("fixes %j", (code, fixed, name) => {
      expect(fix(`${declared}${code}`)).toBe(
        `${from(name)}${declared}${fixed}`,
      );
    });

    it("reads the arguments of a function as no global", () => {
      const code = (test: string) => `function f() { return ${test}; }`;

      expect(fix(code('typeof arguments[0] === "symbol"'))).toBe(
        `${from("isSymbol")}${code("isSymbol(arguments[0])")}`,
      );
    });

    test.each([
      ['typeof x === "function"', "isFunction(x)", "isFunction"],
      ['typeof /* why */ x === "boolean"', "isBoolean(x)", "isBoolean"],
    ])("only suggests a replacement for %j", (code, suggested, name) => {
      expect(fix(`${declared}${code}`)).toBe(`${declared}${code}`);

      expect(suggest(`${declared}${code}`)).toEqual([
        `${from(name)}${declared}${suggested}`,
      ]);
    });

    test.each([
      'typeof window === "undefined"',
      'typeof Error.isError === "function"',
      'typeof globalThis.x === "string"',
      'typeof (globalThis as any)?.[x] === "string"',
      'declare const flag: boolean; typeof flag === "undefined"',
      'typeof x === "object"',
      "typeof x === y",
      'typeof x > "string"',
    ])("reports nothing for %j", (code) => {
      expect(verify(`${declared}${code}`)).toEqual([]);
    });
  });

  describe("prefer-is-error", () => {
    it("only suggests `isError`", () => {
      const code = "(a ?? b) instanceof Error;";

      expect(fix(code)).toBe(code);

      expect(suggest(code)).toEqual([
        'import { isError } from "@auaust/toolkit/error";\n\nisError((a ?? b));',
      ]);
    });

    test.each([
      "x instanceof TypeError",
      "class Error {}\nx instanceof Error",
      "Error in x",
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });
  });

  describe("prefer-negate", () => {
    const imports = 'import { negate } from "@auaust/toolkit/predicate";\n\n';

    it.each([
      "(...args) => !f(...args)",
      "(...args) => { return !f(...args); }",
    ])("only suggests `negate` for %j", (code) => {
      expect(fix(code)).toBe(code);
      expect(suggest(code)).toEqual([`${imports}negate(f)`]);
    });

    it("leaves the negation of `empty` to the rule on compositions", () => {
      const ids = verify(
        'import { empty } from "@auaust/toolkit/general";\n(...args) => !empty(...args);',
      ).map(({ ruleId }) => ruleId);

      expect(ids).toEqual(["toolkit/no-verbose-composition"]);
    });

    test.each([
      "(x) => !f(x)",
      "(...args) => !f(1, ...args)",
      "(x, ...args) => !f(...args)",
      "async (...args) => !f(...args)",
      "(...args) => !a.f(...args)",
      "(...args) => !f?.(...args)",
      "(...args) => f(...args)",
      "(...args) => !f(...others)",
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });
  });

  describe("prefer-get-or-set", () => {
    const imports = 'import { getOrSet } from "@auaust/toolkit/maplike";\n\n';

    test.each([
      [
        "const group = groups.get(key) ?? [];\n\ngroup.push(file);\ngroups.set(key, group);",
        "const group = getOrSet(groups, key, () => []);\n\ngroup.push(file);",
      ],
      [
        "{\n  const x = cache.get(k) ?? read(k);\n\n  cache.set(k, x);\n\n  f(x);\n}",
        "{\n  const x = getOrSet(cache, k, () => read(k));\n\n  f(x);\n}",
      ],
      [
        "let x = this.#cache.get('a') ?? 0;\nthis.log(x);\nthis.#cache.set('a', x);",
        "let x = getOrSet(this.#cache, 'a', 0);\nthis.log(x);",
      ],
      [
        "const x = a.b.get(c.id) ?? {}, y = c.id;\na.d = () => { return config.b; };\nf(c);\na.b.set(c.id, x);",
        "const x = getOrSet(a.b, c.id, () => ({})), y = c.id;\na.d = () => { return config.b; };\nf(c);",
      ],
    ])("only suggests `getOrSet` for %j", (code, suggested) => {
      const [before, after] = code.includes("#cache")
        ? ["class A { #cache; static {\n", "\n} }"]
        : ["", ""];

      const source = `${before}${code}${after}`;

      expect(fix(source)).toBe(source);

      expect(suggest(source)).toEqual([
        `${imports}${before}${suggested}${after}`,
      ]);
    });

    it("keeps what follows the store out of a comment before it", () => {
      const [
        suggested,
      ] = suggest("const x = map.get(k) ?? [];\n// why\nmap.set(k, x); f(x);");

      expect(suggested).toContain(
        "getOrSet(map, k, () => []);\n// why\n f(x);",
      );
    });

    it("reports a fallback awaited without a replacement", () => {
      const [
        message,
        ...others
      ] = verify("const x = map.get(k) ?? await read(k);\nmap.set(k, x);");

      expect(others).toEqual([]);
      expect(message?.ruleId).toBe("toolkit/prefer-get-or-set");
      expect(message?.suggestions ?? []).toEqual([]);
    });

    test.each([
      "const x = map.get(k) ?? [];",
      "const x = map.get(k) ?? [];\nmap.set(other, x);",
      "const x = map.get(k) ?? [];\nother.set(k, x);",
      "const x = map.get(k) ?? 0;\nmap.set(k, x + 1);",
      "const x = map.get(k) || [];\nmap.set(k, x);",
      "const x = map.get(k()) ?? [];\nmap.set(k(), x);",
      "const x = map.get(/a/) ?? [];\nmap.set(/a/, x);",
      "let x = map.get(k) ?? [];\nx = [];\nmap.set(k, x);",
      "const x = map.get(k) ?? [];\nif (a) { map.set(k, x); }",
      "const x = map.get(k) ?? [];\nif (a) { throw a; }\nmap.set(k, x);",
      "() => { const x = map.get(k) ?? []; if (a) return; map.set(k, x); }",
      "async () => { const x = map.get(k) ?? []; await a; map.set(k, x); }",
      "async () => { const x = map.get(k) ?? []; for await (const y of a); map.set(k, x); }",
      "const x = map.get(k) ?? [], size = map.size;\nmap.set(k, x);",
      "const x = map.get(k) ?? [];\nf(() => map);\nmap.set(k, x);",
      "const x = a.map.get(k) ?? [];\nf(a);\na.map.set(k, x);",
      "const x = map.get(k) ?? [];\nk = 1;\nmap.set(k, x);",
      "const x = map.get(item.id) ?? [];\nitem.id++;\nmap.set(item.id, x);",
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });
  });

  describe("prefer-to-deduplicated", () => {
    it("only suggests `toDeduplicated`", () => {
      const code = "[...new Set(a.concat(b))]";

      expect(fix(code)).toBe(code);

      expect(suggest(code)).toEqual([
        'import { toDeduplicated } from "@auaust/toolkit/array";\n\ntoDeduplicated(a.concat(b))',
      ]);
    });

    test.each([
      "[...new Set()]",
      "[...new Set(...x)]",
      "[x, ...new Set(y)]",
      "[...set]",
      "f(...new Set(x))",
      "class Set {}\n[...new Set(x)]",
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });
  });

  describe("prefer-root-import", () => {
    const from = (names: string, module?: string) => {
      const entry = `@auaust/toolkit${module ? `/${module}` : ""}`;

      return `import { ${names} } from "${entry}";\n`;
    };

    test.each([
      [
        `${from("isString", "string")}${from("isNumber as n", "number")}`,
        from("isString, isNumber as n"),
      ],
      [
        `${from("isString, trim", "string")}${from("isNumber", "number")}`,
        `${from("trim", "string")}${from("isNumber").replace("isNumber", "isString, isNumber")}`,
      ],
      [
        `${from("isString, trim", "string")}${from("clamp, isNumber", "number")}`,
        `${from("trim", "string")}${from("clamp", "number")}${from("isString, isNumber")}`,
      ],
      [
        `${from("isString", "string")}${from("isNumber")}`,
        from("isNumber, isString"),
      ],
    ])("fixes %j", (code, fixed) => {
      expect(fix(code)).toBe(fixed);
    });

    it("reports once per file, on the first import to move", () => {
      const code = `${from("isNumber")}${from("isString", "string")}${from("isError", "error")}`;

      expect(verify(code).map(({ line, ruleId }) => [ruleId, line])).toEqual([
        ["toolkit/prefer-root-import", 2],
      ]);
    });

    it("only suggests the merge of an import holding a comment", () => {
      const code = `${from("/* why */ isString", "string")}${from("isNumber", "number")}`;

      expect(fix(code)).toBe(code);
      expect(suggest(code)).toEqual([from("isString, isNumber")]);
    });

    test.each([
      from("isString, isNotString", "string"),
      `${from("trim", "string")}${from("max", "math")}`,
      `${from("isString", "assert")}${from("isNumber", "number")}`,
      `${from("type isString", "string")}${from("isNumber", "number")}`,
      `import * as string from "@auaust/toolkit/string";\n${from("isNumber")}`,
    ])("reports nothing for %j", (code) => {
      expect(verify(code)).toEqual([]);
    });

    test.each([
      [
        `${from("isNumber")}Object.seal(x);`,
        `${from("isNumber")}${from("seal", "object")}seal(x);`,
      ],
      [
        `${from("isNumber")}Object.freeze(x);`,
        `${from("isNumber, freeze")}freeze(x);`,
      ],
      [
        `${from("isNumber", "number")}Object.freeze(x);`,
        `${from("isNumber, freeze")}freeze(x);`,
      ],
    ])("leaves nothing to report once %j is fixed", (code, fixed) => {
      expect(fix(code)).toBe(fixed);
      expect(verify(fixed)).toEqual([]);
    });
  });
});
