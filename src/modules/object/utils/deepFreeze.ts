import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { freeze } from "#modules/object/utils/freeze.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import { ownDescriptor } from "#modules/object/utils/ownDescriptor.ts";
import { ownKeys } from "#modules/object/utils/ownKeys.ts";
import type { DeepReadonly } from "#types";

/**
 * Freezes `value` and each object reachable through own data properties, frozen
 * ones included, never invoking accessors, following prototypes or entering
 * internal slots; `freeze`'s errors propagate.
 *
 * @confined
 */
export function deepFreeze<Value>(value: Value): DeepReadonly<Value> {
  const visited = new Set<object>();
  const pending: unknown[] = [value];

  while (pending.length > 0) {
    const current = pending.pop();

    if (!isContainer(current) || visited.has(current)) {
      continue;
    }

    visited.add(current);
    freeze(current);

    for (const key of ownKeys(current)) {
      const descriptor = ownDescriptor(current, key);

      if (descriptor && hasOwn(descriptor, "value")) {
        pending.push(descriptor.value);
      }
    }
  }

  return value as DeepReadonly<Value>;
}
