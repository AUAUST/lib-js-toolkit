import type { Helper } from "#extensions/eslint/types";

/**
 * Defines the helper `helper` as the entry of `module` exports it.
 *
 * @pure
 */
export function defineHelper(helper: string, module: string): Helper {
  return { helper, entry: `${__NAME__}/${module}` };
}
