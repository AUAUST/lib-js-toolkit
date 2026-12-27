import type { Replacement } from "#extensions/eslint/types/Replacement.ts";

/**
 * A replacement a report offers, under the message suggesting it; `isDropIn`
 * tells whether it surely changes nothing for the code around it.
 */
export interface Offer extends Replacement {
  readonly isDropIn: boolean;
  readonly messageId: string;
  readonly data?: Readonly<Record<string, string>>;
}
