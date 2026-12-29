import { absent } from "#modules/merger/internals/absent.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import { ownEnumerableKeys } from "#modules/object/utils/ownEnumerableKeys.ts";
import type { MergeRule } from "#types";

type Mergeable = Record<PropertyKey, unknown>;

type Fold = (
  values: readonly unknown[],
  start: unknown,
  path: readonly PropertyKey[],
) => unknown;

function mergeKeyByRule(
  target: Mergeable,
  key: PropertyKey,
  sources: readonly Mergeable[],
  path: readonly PropertyKey[],
  rule: MergeRule,
  fold: Fold,
): void {
  const held = hasOwn(target, key);
  const current = held ? target[key] : absent;
  const values: unknown[] = held ? [current] : [];

  for (const source of sources) {
    if (hasOwn(source, key)) {
      values.push(source[key]);
    }
  }

  const keyPath = [...path, key];

  target[key] = rule(values, {
    key,
    path: keyPath,
    target,
    merge: (merged) => {
      return held && merged[0] === current
        ? fold(merged.slice(1), current, keyPath)
        : fold(merged, absent, keyPath);
    },
  });
}

/**
 * Sets each key of `sources` on `target` to what `rule` returns for its values,
 * `fold` merging into `start`, or `absent`, those the rule hands back.
 */
export function mergeByRule(
  target: Mergeable,
  sources: readonly Mergeable[],
  path: readonly PropertyKey[],
  rule: MergeRule,
  fold: Fold,
): void {
  const keys = new Set<PropertyKey>();

  for (const source of sources) {
    for (const key of ownEnumerableKeys(source)) {
      keys.add(key);
    }
  }

  keys.delete("__proto__");

  for (const key of keys) {
    mergeKeyByRule(target, key, sources, path, rule, fold);
  }
}
