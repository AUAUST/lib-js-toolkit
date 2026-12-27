import { readEntry } from "#extensions/eslint/internals/readEntry.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";
import type { Helper } from "#extensions/eslint/types";

/**
 * Reads the function a helper is, `undefined` when its entry has none so named.
 */
export function readHelper({ entry, helper }: Helper): unknown {
  return getOwn(readEntry(entry) ?? {}, helper);
}
