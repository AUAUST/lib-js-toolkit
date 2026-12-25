import type { countable } from "#modules/protocol/symbols";

/**
 * An object stating its own count, a non-negative safe integer.
 */
export interface Countable {
  [countable](): number;
}
