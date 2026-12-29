import { isFunction } from "#modules/function/guards/isFunction.ts";
import { otherObjectsLeaf, typeParents } from "#modules/guard/constants";
import { create } from "#modules/object/utils/create.ts";
import { entries } from "#modules/object/utils/entries.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import { keys } from "#modules/object/utils/keys.ts";
import { values } from "#modules/object/utils/values.ts";
import type { TypeLeaf, TypeName } from "#types";

type TypeNode = keyof typeof typeParents;

type TrapFn = (this: unknown, ...args: unknown[]) => unknown;

type TrapNodes = Partial<Record<TypeNode, TrapFn>>;

type TrapTable = Partial<Record<TypeLeaf, TrapFn>>;

function isTrapName(name: string): name is TypeName | "default" {
  return (
    name === "default" ||
    (name !== otherObjectsLeaf && hasOwn(typeParents, name))
  );
}

function typeLeaves() {
  const parents = new Set<TypeNode | null>(values(typeParents));

  return keys(typeParents).filter((node): node is TypeLeaf => {
    return !parents.has(node);
  });
}

function collectTraps(traps: Readonly<Record<string, unknown>>) {
  const nodes = create<TrapNodes>(null);

  for (const [name, trap] of entries(traps)) {
    if (!isTrapName(name)) {
      throw new TypeError(
        `Expected a type name or "default", received "${name}".`,
      );
    }

    if (!isFunction(trap)) {
      throw new TypeError(`Expected the "${name}" trap to be a function.`);
    }

    const node = name === "default" ? "unknown" : name;

    if (nodes[node] !== undefined) {
      throw new TypeError(`Expected "default" or "unknown", received both.`);
    }

    nodes[node] = trap;
  }

  return nodes;
}

function deepestTrap(leaf: TypeLeaf, nodes: TrapNodes) {
  for (
    let node: TypeNode | null = leaf;
    node !== null;
    node = typeParents[node]
  ) {
    const trap = nodes[node];

    if (trap !== undefined) {
      return {
        node,
        trap,
      };
    }
  }
}

/**
 * Maps each type leaf to the trap of the deepest type name on its chain, a leaf
 * without any left out.
 *
 * @throws {TypeError} on a key that is no type name or `default`, a trap that is
 * no function, `default` beside `unknown`, or a trap no leaf reaches.
 * @pure
 */
export function resolveTraps(
  traps: Readonly<Record<string, unknown>>,
): TrapTable {
  const nodes = collectTraps(traps);
  const table = create<TrapTable>(null);
  const reached = new Set<string>();

  for (const leaf of typeLeaves()) {
    const deepest = deepestTrap(leaf, nodes);

    if (deepest === undefined) {
      continue;
    }

    table[leaf] = deepest.trap;

    reached.add(deepest.node);
  }

  for (const node of keys(nodes)) {
    if (!reached.has(node)) {
      throw new TypeError(
        `Expected the "${node}" trap to be reachable, but deeper traps cover all its types.`,
      );
    }
  }

  return table;
}
