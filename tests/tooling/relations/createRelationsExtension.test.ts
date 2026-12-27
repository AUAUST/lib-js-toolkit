import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { promisify } from "node:util";

import { describe, expect, it } from "vitest";

import { createProject } from "#tests/helpers/createProject.ts";

const run = promisify(execFile);
const root = resolve(import.meta.dirname, "../../..");

const config = `import { defineConfig } from "@auaust/engrenage/config";
import { entry, index, role, utils } from "@auaust/engrenage/roles";
import { createRelationsExtension } from ${JSON.stringify(join(root, "tooling/relations/index.ts"))};
import { native } from ${JSON.stringify(join(root, "tooling/tags/index.ts"))};

export default defineConfig({
  preset: "library",
  extensions: [createRelationsExtension()],
  docs: { tags: { append: [native()] } },
  src: {
    roles: [
      entry(),
      index(),
      utils({ public: true, collected: true }),
      role({ name: "internals", purpose: "Internals.", exports: "named-match", public: false }),
    ],
    structure: {
      namespaces: {
        modules: { children: "domains", purpose: "Modules.", domains: { "*": { public: true } } },
      },
    },
  },
});
`;

function createHelper(name: string, tag: string): string {
  return `/**\n * @native ${tag}\n */\nexport function ${name}(): void {}\n`;
}

async function syncRelations(helpers: Record<string, string>): Promise<string> {
  const directory = await createProject({
    "package.json": `{ "name": "fixture", "version": "0.0.0", "type": "module", "private": true }\n`,
    "engrenage.config.ts": config,
    "src/modules/array/.domain.json": `{ "purpose": "Arrays." }\n`,
    "src/modules/iterable/.domain.json": `{ "purpose": "Iterables." }\n`,
    ...helpers,
  });

  await run(join(root, "node_modules/.bin/engrenage"), ["sync", "relations"], {
    cwd: directory,
  });

  return readFile(
    join(directory, "src/extensions/relations/constants.ts"),
    "utf-8",
  );
}

describe("createRelationsExtension", () => {
  it(
    "maps a native to every helper covering it and the ways to call each",
    { timeout: 60_000 },
    async () => {
      const map = await syncRelations({
        "src/modules/array/utils/groupByToMap.ts": createHelper(
          "groupByToMap",
          "variant Map.groupBy",
        ),
        "src/modules/iterable/utils/lookUp.ts": createHelper(
          "lookUp",
          "variant Map.prototype.get",
        ),
        "src/modules/iterable/utils/groupByToMap.ts": `/** @native variant Map.groupBy */
export function groupByToMap(a: string, b: (c: string, d?: string) => void, c?: string): void;
export function groupByToMap(a: string, b: string, ...c: string[]): void;
export function groupByToMap(a: number, b: string, ...c: string[]): void;
export function groupByToMap(a?: Iterable<unknown> | ((...b: string[]) => void)): void;
export function groupByToMap(): void {}
`,
      });

      expect(map).toContain('  "Map.prototype.get": [');

      expect(map).toContain(`  "Map.groupBy": [
    {"relation":"variant","helper":"groupByToMap","entry":"fixture/array","signatures":[{"minimum":0,"maximum":0,"callbacks":{}}],"isRefined":false,"isConst":false},
    {"relation":"variant","helper":"groupByToMap","entry":"fixture/iterable","signatures":[{"minimum":2,"maximum":3,"callbacks":{"1":2}},{"minimum":2,"maximum":null,"callbacks":{}},{"minimum":0,"maximum":1,"callbacks":{"0":null}}],"isRefined":false,"isConst":false},
  ],`);
    },
  );

  it(
    "stops a helper's arguments at the first it takes otherwise than the native",
    { timeout: 60_000 },
    async () => {
      const map = await syncRelations({
        "src/modules/array/utils/clone.ts": `/** @native variant structuredClone */
export function clone<Value>(value: Value, options?: { arrays?: boolean }): Value {
  return value;
}
`,
        "src/modules/array/utils/join.ts": `/** @native nullsafe Array.prototype.join */
export function join<Separator extends string>(items: unknown[], separator?: Separator): void {}
`,
      });

      expect(map).toContain(
        '"helper":"clone","entry":"fixture/array","signatures":[{"minimum":1,"maximum":1,',
      );

      expect(map).toContain(
        '"helper":"join","entry":"fixture/array","signatures":[{"minimum":1,"maximum":2,',
      );
    },
  );

  it(
    "fails on a tag naming no native, naming its file",
    { timeout: 60_000 },
    async () => {
      const sync = syncRelations({
        "src/modules/array/utils/map.ts": createHelper(
          "map",
          "equal Array.prototype.mpa",
        ),
      });

      await expect(sync).rejects.toThrow(
        "src/modules/array/utils/map.ts declares `@native equal Array.prototype.mpa`",
      );
    },
  );

  it(
    "tells helpers inferring literals as constants",
    { timeout: 60_000 },
    async () => {
      const map = await syncRelations({
        "src/modules/array/utils/awaitAll.ts": `/** @native equal Promise.all */
export async function awaitAll<const Values extends readonly unknown[]>(values: Values): Promise<Values> { return values; }
`,
        "src/modules/array/utils/toPromise.ts": `/** @native equal Promise.resolve */
export async function toPromise<Value>(value: Value): Promise<Value> { return value; }
`,
      });

      expect(map).toMatch(/"helper":"awaitAll".*"isConst":true/u);
      expect(map).toMatch(/"helper":"toPromise".*"isConst":false/u);
    },
  );

  it(
    "fails on a method of an interface not ruled on, naming it",
    { timeout: 60_000 },
    async () => {
      const sync = syncRelations({
        "src/modules/array/utils/settle.ts": createHelper(
          "settle",
          "variant Promise.prototype.then",
        ),
      });

      await expect(sync).rejects.toThrow(
        "declares `@native variant Promise.prototype.then` on settle, but `findInterfaceGlobal` rules on no PromiseLike",
      );
    },
  );

  it(
    "fails on a tag whose arguments are no literal numbers",
    { timeout: 60_000 },
    async () => {
      const sync = syncRelations({
        "src/modules/array/utils/nth.ts": createHelper(
          "nth",
          "equal Array.prototype.at(index)",
        ),
      });

      await expect(sync).rejects.toThrow(
        "src/modules/array/utils/nth.ts`: `@native`",
      );
    },
  );

  it(
    "fails on a tagged function no module entry exports, naming its file",
    { timeout: 60_000 },
    async () => {
      const sync = syncRelations({
        "src/modules/array/internals/map.ts": createHelper(
          "map",
          "equal Array.prototype.map",
        ),
      });

      await expect(sync).rejects.toThrow(
        "src/modules/array/internals/map.ts declares `@native equal Array.prototype.map` on map, which no module entry exports",
      );
    },
  );

  it(
    "fails on a tagged function its file does not export, naming the file",
    { timeout: 60_000 },
    async () => {
      const sync = syncRelations({
        "src/modules/array/utils/map.ts": `${createHelper(
          "map",
          "equal Array.prototype.map",
        )}\n/** @native equal Array.prototype.at */\nfunction at(): void {}\n`,
      });

      await expect(sync).rejects.toThrow(
        "src/modules/array/utils/map.ts declares `@native equal Array.prototype.at` on a function it does not export",
      );
    },
  );
});
