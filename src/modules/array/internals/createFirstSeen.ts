/**
 * Creates a test accepting each key the first time it receives it, compared
 * by SameValueZero.
 *
 * @pure
 */
export function createFirstSeen(): (key: unknown) => boolean {
  const seen = new Set<unknown>();

  return (key) => {
    if (seen.has(key)) {
      return false;
    }

    seen.add(key);

    return true;
  };
}
