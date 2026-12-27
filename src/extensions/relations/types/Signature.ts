/**
 * One way to call a helper: the arguments it takes and, by position, those it
 * passes to a callback, `null` being any number.
 */
export interface Signature {
  readonly minimum: number;
  readonly maximum: number | null;
  readonly callbacks: Readonly<Record<string, number | null>>;
}
