/**
 * How many arguments the calls of a helper take, `maximum` being `null` when
 * nothing bounds it.
 */
export interface Parameters {
  readonly minimum: number;
  readonly maximum: number | null;
}
