/**
 * `Target` with its keys widened to any `string` or `symbol`, whichever it holds,
 * each giving any of its values.
 */
export type LooseRecord<Target> = Record<
  | (Extract<keyof Target, string | number> extends never ? never : string)
  | (Extract<keyof Target, symbol> extends never ? never : symbol),
  Target[keyof Target]
>;
