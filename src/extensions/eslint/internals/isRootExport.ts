import { readEntry } from "#extensions/eslint/internals/readEntry.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";

/**
 * Tells whether toolkit's root entry exports `value` under `name`.
 */
export function isRootExport(name: string, value: unknown): boolean {
  return (
    value !== undefined && getOwn(readEntry(__NAME__) ?? {}, name) === value
  );
}
