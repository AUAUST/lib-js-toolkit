import { toMethodCaller } from "#modules/internal/utils/toMethodCaller.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import type {
  Maybe,
  MethodName,
  MethodParameters,
  MethodReturnType,
} from "#types";

/**
 * Lazily maps each value of an iterable, passing it with its index; returns a new
 * single-use iterator and never mutates the source. A method name instead calls
 * that method on each value with the given arguments; a union value type accepts
 * only a name every member has. The source is read lazily: changes made to it
 * before a value is pulled are visible. A nullish source returns `undefined`.
 *
 * @throws {TypeError} at call time when the source is not iterable or the mapper
 * is neither a function nor a property key.
 * @pure
 * @native variant Iterator.prototype.map
 */
export function map<Input, Output>(
  iterable: Iterable<Input>,
  mapper: (value: Input, index: number) => Output,
): IteratorObject<Output, undefined>;
export function map<Input, const Name extends MethodName<Input>>(
  iterable: Iterable<Input>,
  method: Name,
  ...args: MethodParameters<Input, Name>
): IteratorObject<MethodReturnType<Input, Name>, undefined>;
export function map<Input, Output>(
  iterable: Maybe<Iterable<Input>>,
  mapper: (value: Input, index: number) => Output,
): IteratorObject<Output, undefined> | undefined;
export function map<Input, const Name extends MethodName<Input>>(
  iterable: Maybe<Iterable<Input>>,
  method: Name,
  ...args: MethodParameters<Input, Name>
): IteratorObject<MethodReturnType<Input, Name>, undefined> | undefined;
export function map(
  iterable: Maybe<Iterable<unknown>>,
  mapper: ((value: unknown, index: number) => unknown) | PropertyKey,
  ...args: readonly unknown[]
): IteratorObject<unknown, undefined> | undefined {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  return mapped(iterable, toMethodCaller(mapper, args));
}

function* mapped<Input, Output>(
  iterable: Iterable<Input>,
  mapper: (value: Input, index: number) => Output,
): Generator<Output, undefined, unknown> {
  let index = 0;

  for (const value of iterable) {
    yield mapper(value, index++);
  }
}
