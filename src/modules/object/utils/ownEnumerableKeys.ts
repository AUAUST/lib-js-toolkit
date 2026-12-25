import { isEnumerable } from "#modules/object/utils/isEnumerable.ts";
import { keys } from "#modules/object/utils/keys.ts";
import { ownSymbols } from "#modules/object/utils/ownSymbols.ts";

/**
 * Lists `target`'s own enumerable string and symbol keys, in `Reflect.ownKeys`
 * order: the keys object spread copies.
 *
 * @pure
 */
export function ownEnumerableKeys<Target extends {}>(
  target: Target,
): (keyof Target)[] {
  const enumerableKeys: PropertyKey[] = keys(target);

  for (const symbol of ownSymbols(target)) {
    if (isEnumerable(target, symbol)) {
      enumerableKeys.push(symbol);
    }
  }

  return enumerableKeys as (keyof Target)[];
}
