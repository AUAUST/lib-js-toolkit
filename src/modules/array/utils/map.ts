import { asArray } from "#modules/array/utils/asArray.ts";
import { toMethodCaller } from "#modules/internal/utils/toMethodCaller.ts";
import type {
  Maybe,
  MethodName,
  MethodParameters,
  MethodReturnType,
} from "#types";

/**
 * Maps each item of an array into a new array of the same length, passing it
 * with its index; holes stay holes, as with `Array.prototype.map`. Any other
 * iterable but a string is copied once first. A method name instead calls that
 * method on each item with the given arguments; a union item type accepts only
 * a name every member has. A nullish iterable returns `undefined`.
 *
 * @throws {TypeError} when the iterable is a string or is not iterable, or the
 * mapper is neither a function nor a property key.
 * @pure
 * @native nullsafe Array.prototype.map
 */
export function map<Items extends readonly unknown[], Output>(
  iterable: Items,
  mapper: (value: Items[number], index: number) => Output,
): { -readonly [Index in keyof Items]: Output };
export function map<
  Items extends readonly unknown[],
  const Name extends MethodName<Items[number]>,
>(
  iterable: Items,
  method: Name,
  ...args: MethodParameters<Items[number], Name>
): {
  -readonly [Index in keyof Items]: MethodReturnType<Items[number], Name>;
};
export function map<Item, Output>(
  iterable: Iterable<Item> & object,
  mapper: (value: Item, index: number) => Output,
): Output[];
export function map<Item, const Name extends MethodName<Item>>(
  iterable: Iterable<Item> & object,
  method: Name,
  ...args: MethodParameters<Item, Name>
): MethodReturnType<Item, Name>[];
export function map<Items extends readonly unknown[], Output>(
  iterable: Maybe<Items>,
  mapper: (value: Items[number], index: number) => Output,
): { -readonly [Index in keyof Items]: Output } | undefined;
export function map<
  Items extends readonly unknown[],
  const Name extends MethodName<Items[number]>,
>(
  iterable: Maybe<Items>,
  method: Name,
  ...args: MethodParameters<Items[number], Name>
):
  | {
      -readonly [Index in keyof Items]: MethodReturnType<Items[number], Name>;
    }
  | undefined;
export function map<Item, Output>(
  iterable: Maybe<Iterable<Item> & object>,
  mapper: (value: Item, index: number) => Output,
): Output[] | undefined;
export function map<Item, const Name extends MethodName<Item>>(
  iterable: Maybe<Iterable<Item> & object>,
  method: Name,
  ...args: MethodParameters<Item, Name>
): MethodReturnType<Item, Name>[] | undefined;
export function map(
  iterable: Maybe<Iterable<unknown> & object>,
  mapper: ((value: unknown, index: number) => unknown) | PropertyKey,
  ...args: readonly unknown[]
): unknown[] | undefined {
  if (iterable == null) {
    return;
  }

  const array = asArray(iterable);

  const mapItem = toMethodCaller(mapper, args);

  return array.map((item, index) => mapItem(item, index));
}
