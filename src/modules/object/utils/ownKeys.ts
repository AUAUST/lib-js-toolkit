import { isContainer } from "#modules/guard/guards/isContainer.ts";

/**
 * Lists the own string and symbol keys, non-enumerable ones included; a
 * primitive has none.
 *
 * @pure
 */
export function ownKeys<Target extends {}>(target: Target): (keyof Target)[] {
  return isContainer(target)
    ? (Reflect.ownKeys(target) as (keyof Target)[])
    : [];
}
