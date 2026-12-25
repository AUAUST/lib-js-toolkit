import { assertArray } from "#modules/array/internals/assertArray.ts";
import { toMethodCaller } from "#modules/internal/utils/toMethodCaller.ts";
import type {
  Maybe,
  MethodName,
  MethodParameters,
  MethodReturnType,
} from "#types";

/**
 * Maps each item of an array in place, passing it with its index, and returns
 * the same array; holes stay holes, as with `Array.prototype.map`. A method name
 * instead calls that method on each item with the given arguments; a union item
 * type accepts only a name every member has. A nullish array returns `undefined`.
 *
 * @throws {TypeError} when the array is neither nullish nor an array.
 * @throws {TypeError} when the mapper is neither a function nor a property key.
 * @confined
 */
export function transform<Items extends unknown[], Output>(
  array: Items,
  mapper: (value: Items[number], index: number) => Output,
): { [Index in keyof Items]: Output };
export function transform<
  Items extends unknown[],
  const Name extends MethodName<Items[number]>,
>(
  array: Items,
  method: Name,
  ...args: MethodParameters<Items[number], Name>
): { [Index in keyof Items]: MethodReturnType<Items[number], Name> };
export function transform<Items extends unknown[], Output>(
  array: Maybe<Items>,
  mapper: (value: Items[number], index: number) => Output,
): { [Index in keyof Items]: Output } | undefined;
export function transform<
  Items extends unknown[],
  const Name extends MethodName<Items[number]>,
>(
  array: Maybe<Items>,
  method: Name,
  ...args: MethodParameters<Items[number], Name>
):
  { [Index in keyof Items]: MethodReturnType<Items[number], Name> } | undefined;
export function transform(
  array: Maybe<unknown[]>,
  mapper: ((value: unknown, index: number) => unknown) | PropertyKey,
  ...args: readonly unknown[]
): unknown[] | undefined {
  if (array == null) {
    return;
  }

  assertArray(array);

  const mapItem = toMethodCaller(mapper, args);

  const output: unknown[] = array;

  for (let index = 0; index < array.length; index++) {
    if (!(index in array)) {
      continue;
    }

    output[index] = mapItem(array[index], index);
  }

  return output;
}
