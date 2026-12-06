import { has } from "#modules/object/utils/has.ts";

/**
 * Returns `function owned`, telling whether its candidate has `key`, own or
 * inherited, as `object.has` does.
 *
 * @pure
 */
export function hasProperty<Key extends PropertyKey>(
  key: Key,
): <Target>(candidate: Target) => candidate is Target & Record<Key, unknown> {
  return function owned<Target>(
    candidate: Target,
  ): candidate is Target & Record<Key, unknown> {
    return has(candidate, key);
  };
}
