import { relations } from "#extensions/relations/constants";
import { groupByToMap } from "#modules/array/utils/groupByToMap.ts";
import { entries } from "#modules/object/utils/entries.ts";
import type { StaticNative } from "#extensions/eslint/types";

/**
 * Lists the static natives a helper covers, by global.
 *
 * @pure
 */
export function listStaticNatives(): ReadonlyMap<
  string,
  readonly StaticNative[]
> {
  const natives = entries(relations)
    .filter(([path]) => !path.includes(".prototype."))
    .map(([path, covering]) => {
      const [global = path] = path.split(".");

      return {
        path,
        global,
        covering,
      };
    });

  return groupByToMap(natives, "global");
}
