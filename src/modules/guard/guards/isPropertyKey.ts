/** @pure */
export function isPropertyKey(candidate: unknown): candidate is PropertyKey {
  return (
    typeof candidate === "string" ||
    typeof candidate === "number" ||
    typeof candidate === "symbol"
  );
}
