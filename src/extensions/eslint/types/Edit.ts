/**
 * Text taking the place of a range of the file, an insertion when it is empty.
 */
export interface Edit {
  readonly range: readonly [start: number, end: number];
  readonly text: string;
}
