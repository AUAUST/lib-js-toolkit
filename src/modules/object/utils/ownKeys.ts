import { isContainer } from "#modules/guard/guards/isContainer.ts";

/** @confined */
export function ownKeys<Target extends {}>(target: Target): (keyof Target)[] {
  return isContainer(target)
    ? (Reflect.ownKeys(target) as (keyof Target)[])
    : [];
}
