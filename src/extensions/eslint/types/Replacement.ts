import type { Rule } from "eslint";

/**
 * A change of the file's code, lossless when it drops no comment.
 */
export interface Replacement {
  readonly isLossless: boolean;
  readonly fix: Rule.ReportFixer;
}
