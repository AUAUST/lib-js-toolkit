import { relations } from "#extensions/relations/constants";
import { entries } from "#modules/object/utils/entries.ts";
import type { Native } from "#extensions/eslint/types";

const methodPattern = /^[^.]+\.prototype\.[^.]+$/u;

/**
 * Lists the natives a helper covers.
 *
 * @pure
 */
export function listNatives(): readonly Native[] {
  return entries(relations).map(([path, covering]) => {
    const [global = path] = path.split(".");

    return {
      path,
      global,
      isMethod: methodPattern.test(path),
      covering,
    };
  });
}
