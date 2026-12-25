import type { countable } from "#modules/protocol/symbols";

/**
 * A `Countable` whose count is always zero.
 */
export interface EmptyCountable {
  [countable](): 0;
}
