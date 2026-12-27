import { relations } from "#extensions/relations/constants";
import { entries } from "#modules/object/utils/entries.ts";
import type { Native } from "#extensions/eslint/types";

const methodPattern = /^[^.]+\.prototype\.[^.(]+(?<call>\(.*\))?$/u;

/**
 * Lists the natives a helper covers.
 *
 * @pure
 */
export function listNatives(): readonly Native[] {
  return entries(relations).map(([path, covering]) => {
    const method = methodPattern.exec(path);
    const [global = path] = path.split(".");

    return {
      path,
      global,
      isMethod: method !== null,
      hasArguments: method?.groups?.["call"] !== undefined,
      covering,
    };
  });
}
