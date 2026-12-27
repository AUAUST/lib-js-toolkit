import { isContainer } from "#modules/guard/guards/isContainer.ts";

/**
 * Lists the own string keys, non-enumerable ones included; a primitive has none.
 *
 * @pure
 * @native variant Object.getOwnPropertyNames
 */
export function ownNames<Target extends {}>(
  target: Target,
): (keyof Target & string)[] {
  return isContainer(target)
    ? (Object.getOwnPropertyNames(target) as (keyof Target & string)[])
    : [];
}
