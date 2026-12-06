import { isArray } from "#modules/array/guards/isArray.ts";
import { join } from "#modules/array/utils/join.ts";
import { map } from "#modules/array/utils/map.ts";
import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { isPlainObject } from "#modules/object/guards/isPlainObject.ts";
import { freeze } from "#modules/object/utils/freeze.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import { isFrozen } from "#modules/object/utils/isFrozen.ts";
import { traverse } from "#modules/object/utils/traverse.ts";
import type { DeepReadonly } from "#types";

/**
 * Deeply freezes and returns a constant: a primitive, a frozen object kept as
 * is, or an array or plain object of constants. Freezes nothing when it throws.
 *
 * @throws {TypeError} naming the first accessor or other unfrozen object.
 * @confined
 */
export function constant<const Value>(value: Value): DeepReadonly<Value> {
  const containers: object[] = [];

  traverse(value, (current, path, descriptor) => {
    if (descriptor && !hasOwn(descriptor, "value")) {
      throw new TypeError(`Expected a data property at ${formatPath(path)}`);
    }

    if (isArray(current) || isPlainObject(current)) {
      containers.push(current);

      return true;
    }

    if (isContainer(current) && !isFrozen(current)) {
      throw new TypeError(
        `Expected an array, a plain object or a frozen object at ${formatPath(path)}`,
      );
    }

    return false;
  });

  for (const container of containers) {
    freeze(container);
  }

  return value as DeepReadonly<Value>;
}

function formatPath(path: readonly PropertyKey[]): string {
  return path.length > 0 ? `'${join(map(path, String), ".")}'` : "the root";
}
