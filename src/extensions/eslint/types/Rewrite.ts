import type { Edit } from "#extensions/eslint/types/Edit.ts";
import type { ImportedHelper } from "#extensions/eslint/types/ImportedHelper.ts";

/**
 * Edits of the file's code, imports aside, with the helper they put there, if any.
 */
export interface Rewrite {
  readonly edits: readonly Edit[];
  readonly helper?: ImportedHelper;
}
