import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { freeze } from "#modules/object/utils/freeze.ts";
import { traverse } from "#modules/object/utils/traverse.ts";
import type { DeepReadonly } from "#types";

/**
 * Freezes `value` and each object reachable through own data properties, frozen
 * ones included, never invoking accessors, following prototypes or entering
 * internal slots; `freeze`'s errors propagate.
 *
 * @confined
 */
export function deepFreeze<Value>(value: Value): DeepReadonly<Value> {
  traverse(value, freezeContainer);

  return value as DeepReadonly<Value>;
}

function freezeContainer(value: unknown): boolean {
  if (isContainer(value)) {
    freeze(value);
  }

  return true;
}
