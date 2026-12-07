import { assertNonStringIterable } from "#modules/array/internals/assertNonStringIterable.ts";

/**
 * A part `assemble` takes the items of, or a skipped `false`, `null`
 * or `undefined`.
 */
export type AssemblyPart<Item = unknown> =
  | readonly Item[]
  | (Iterable<Item> & object)
  | false
  | null
  | undefined;

/**
 * The items a part contributes; skipped parts contribute none.
 */
export type AssembledItem<Part> = Part extends readonly (infer Item)[]
  ? Item
  : Part extends Iterable<infer Item> & object
    ? Item
    : never;

/**
 * Concatenates the items of each part into a new array, skipping `false`,
 * `null` and `undefined` parts. Any other iterable but a string is copied;
 * holes read as `undefined`.
 *
 * @throws {TypeError} when a part is a string or is not iterable.
 * @pure
 */
export function assemble<Parts extends readonly AssemblyPart[]>(
  ...parts: Parts
): AssembledItem<Parts[number]>[];
export function assemble(...parts: readonly AssemblyPart[]): unknown[] {
  const result: unknown[] = [];

  for (const part of parts) {
    if (part == null || part === false) {
      continue;
    }

    assertNonStringIterable(part);

    for (const item of part) {
      result.push(item);
    }
  }

  return result;
}
