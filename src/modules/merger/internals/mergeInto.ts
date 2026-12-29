import { absent } from "#modules/merger/internals/absent.ts";
import { mergeByRule } from "#modules/merger/internals/mergeByRule.ts";
import { takeUnseenSources } from "#modules/merger/internals/takeUnseenSources.ts";
import { isPlainObject } from "#modules/object/guards/isPlainObject.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import { ownEnumerableKeys } from "#modules/object/utils/ownEnumerableKeys.ts";
import type { MergeRule } from "#types";

type Mergeable = Record<PropertyKey, unknown>;

interface MergeState {
  readonly copies: WeakMap<object, Mergeable>;
  readonly pairs: WeakMap<object, WeakSet<object>>;
  readonly rule: MergeRule | undefined;
}

const unchanged = Symbol("unchanged");

function copyOf(
  source: Mergeable,
  path: readonly PropertyKey[],
  state: MergeState,
): Mergeable {
  const existing = state.copies.get(source);

  if (existing) {
    return existing;
  }

  const copy: Mergeable = {};

  state.copies.set(source, copy);
  mergeSources(copy, [source], path, state);

  return copy;
}

function combine(
  current: unknown,
  value: unknown,
  path: readonly PropertyKey[],
  state: MergeState,
): unknown {
  if (current === absent) {
    return isPlainObject(value) ? copyOf(value, path, state) : value;
  }

  if (!isPlainObject(value)) {
    return isPlainObject(current) ? unchanged : value;
  }

  if (isPlainObject(current)) {
    mergeSources(current, [value], path, state);
  }

  return unchanged;
}

function foldValues(
  values: readonly unknown[],
  start: unknown,
  path: readonly PropertyKey[],
  state: MergeState,
): unknown {
  let result = start;

  for (const value of values) {
    const combined = combine(result, value, path, state);

    if (combined !== unchanged) {
      result = combined;
    }
  }

  return result;
}

function mergeSource(
  target: Mergeable,
  source: Mergeable,
  path: readonly PropertyKey[],
  state: MergeState,
): void {
  for (const key of ownEnumerableKeys(source)) {
    if (key === "__proto__") {
      continue;
    }

    const current = hasOwn(target, key) ? target[key] : absent;
    const combined = combine(current, source[key], path, state);

    if (combined !== unchanged) {
      target[key] = combined;
    }
  }
}

function mergeSources(
  target: Mergeable,
  sources: readonly unknown[],
  path: readonly PropertyKey[],
  state: MergeState,
): void {
  const unseen = takeUnseenSources(target, sources, state.pairs);

  if (state.rule) {
    return void mergeByRule(
      target,
      unseen,
      path,
      state.rule,
      (values, start, keyPath) => {
        return foldValues(values, start, keyPath, state);
      },
    );
  }

  for (const source of unseen) {
    mergeSource(target, source, path, state);
  }
}

/**
 * Merges `sources` into `target` in argument order under the merge rule, or under
 * `rule` for every key at every depth when given, and returns `target`.
 *
 * @confined
 */
export function mergeInto(
  target: Mergeable,
  sources: readonly unknown[],
  rule?: MergeRule,
): Mergeable {
  mergeSources(target, sources, [], {
    copies: new WeakMap(),
    pairs: new WeakMap(),
    rule,
  });

  return target;
}
