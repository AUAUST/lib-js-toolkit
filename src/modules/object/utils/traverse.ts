import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { ownDescriptor } from "#modules/object/utils/ownDescriptor.ts";
import { ownKeys } from "#modules/object/utils/ownKeys.ts";

type TraverseVisitor = (
  value: unknown,
  path: readonly PropertyKey[],
  descriptor: PropertyDescriptor | undefined,
) => boolean;

interface PendingNode {
  readonly value: unknown;
  readonly path: readonly PropertyKey[];
  readonly descriptor: PropertyDescriptor | undefined;
}

/**
 * Visits `value`, then depth-first each own property of each object the visitor
 * returns `true` for, symbol keys included; reaches each object once, never
 * invoking accessors.
 *
 * @pure
 */
export function traverse(value: unknown, visitor: TraverseVisitor): void {
  const reached = new Set<object>();

  const pending: PendingNode[] = [
    {
      value,
      path: [],
      descriptor: undefined,
    },
  ];

  for (let node = pending.pop(); node; node = pending.pop()) {
    const { value: current, path } = node;

    if (!isContainer(current)) {
      visitor(current, path, node.descriptor);
    } else if (!reached.has(current)) {
      reached.add(current);

      if (visitor(current, path, node.descriptor)) {
        pushProperties(pending, current, path);
      }
    }
  }
}

function pushProperties(
  pending: PendingNode[],
  container: object,
  path: readonly PropertyKey[],
): void {
  const keys = ownKeys(container);

  for (let index = keys.length - 1; index >= 0; index--) {
    const key = keys[index];
    const descriptor = ownDescriptor(container, key);

    if (descriptor) {
      pending.push({
        value: descriptor.value,
        path: [...path, key],
        descriptor,
      });
    }
  }
}
