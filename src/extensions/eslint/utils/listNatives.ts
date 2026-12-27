import { parseNative } from "#extensions/relations";
import { relations } from "#extensions/relations/constants";
import { entries } from "#modules/object/utils/entries.ts";
import type { Native } from "#extensions/eslint/types";

/**
 * Lists the natives a helper covers.
 *
 * @pure
 */
export function listNatives(): readonly Native[] {
  return entries(relations).map(([path, covering]) => {
    const { global, isMethod, hasArguments } = parseNative(path);

    return {
      path,
      global,
      isMethod,
      hasArguments,
      covering,
    };
  });
}
