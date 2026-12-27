import type { Edit } from "#extensions/eslint/types";

/**
 * Tells whether `edits` take away the code of a range, none repeating it.
 */
export function isDropped(
  edits: readonly Edit[],
  [start, end]: Edit["range"],
): boolean {
  const holds = (range: Edit["range"]) => {
    return range[0] <= start && end <= range[1];
  };

  return edits.some(({ range, kept = [] }) => {
    return holds(range) && !kept.some(holds);
  });
}
