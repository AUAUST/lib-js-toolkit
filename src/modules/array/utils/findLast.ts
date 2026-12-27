import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import type { BivariantTypeGuard, Maybe } from "#types";

/**
 * Returns the last item of an array the predicate accepts, or `undefined` when
 * none does; holes read as `undefined`, as with `Array.prototype.findLast`. The
 * predicate receives each item with its index; a type predicate narrows the
 * result. A property name instead accepts the last item whose member is truthy,
 * calling it when it is a method; a union item type accepts only a name every
 * member has. A nullish array returns `undefined`.
 *
 * @throws {TypeError} when the predicate is neither a function nor a property key.
 * @pure
 * @native nullsafe Array.prototype.findLast
 */
export function findLast<
  Items extends readonly unknown[],
  Output extends Items[number],
>(
  array: Maybe<Items>,
  predicate: (value: NoInfer<Items[number]>, index: number) => value is Output,
): Output | undefined;
export function findLast<Items extends readonly unknown[], Guarded>(
  array: Maybe<Items>,
  predicate: BivariantTypeGuard<Guarded>,
): Extract<Items[number], Guarded> | undefined;
export function findLast<Items extends readonly unknown[]>(
  array: Maybe<Items>,
  predicate:
    ((value: Items[number], index: number) => unknown) | keyof Items[number],
): Items[number] | undefined;
export function findLast(
  array: Maybe<readonly unknown[]>,
  predicate: ((value: unknown, index: number) => unknown) | PropertyKey,
): unknown {
  if (array == null) {
    return;
  }

  const accepts = toMemberReader(predicate);

  return array.findLast((item, index) => accepts(item, index));
}
