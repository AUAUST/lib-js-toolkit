import { isContainer } from "#modules/guard/guards/isContainer.ts";

/**
 * Lists the own symbol keys, non-enumerable ones included; a primitive has none.
 *
 * @pure
 * @native variant Object.getOwnPropertySymbols
 */
export function ownSymbols<Target extends {}>(
  target: Target,
): (keyof Target & symbol)[] {
  return isContainer(target)
    ? (Object.getOwnPropertySymbols(target) as (keyof Target & symbol)[])
    : [];
}
