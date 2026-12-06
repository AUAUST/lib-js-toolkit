import { isContainer } from "#modules/guard/guards/isContainer.ts";

/** @pure */
export function ownNames<Target extends {}>(
  target: Target,
): (keyof Target & string)[] {
  return isContainer(target)
    ? (Object.getOwnPropertyNames(target) as (keyof Target & string)[])
    : [];
}
