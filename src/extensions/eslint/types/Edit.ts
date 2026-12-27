/**
 * Text taking the place of a range of the file, an insertion when it is empty.
 * `kept` lists the ranges in it whose code the text repeats.
 */
export interface Edit {
  readonly range: readonly [start: number, end: number];
  readonly text: string;
  readonly kept?: readonly Edit["range"][];
}
