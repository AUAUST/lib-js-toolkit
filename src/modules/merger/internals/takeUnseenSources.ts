import { getOrSet } from "#modules/maplike/utils/getOrSet.ts";
import { isPlainObject } from "#modules/object/guards/isPlainObject.ts";
import { addIfAbsent } from "#modules/setlike/utils/addIfAbsent.ts";

type Mergeable = Record<PropertyKey, unknown>;

/**
 * Lists the plain objects of `sources` not yet paired with `target` in
 * `pairs`, and pairs them.
 *
 * @confined
 */
export function takeUnseenSources(
  target: Mergeable,
  sources: readonly unknown[],
  pairs: WeakMap<object, WeakSet<object>>,
): Mergeable[] {
  const seen = getOrSet(pairs, target, () => {
    return new WeakSet();
  });

  const unseen: Mergeable[] = [];

  for (const source of sources) {
    if (isPlainObject(source) && addIfAbsent(seen, source)) {
      unseen.push(source);
    }
  }

  return unseen;
}
