import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import { createRingBuffer } from "#modules/iterable/internals/createRingBuffer.ts";
import { trunc } from "#modules/math/utils/trunc.ts";
import { isFinite } from "#modules/number/guards/isFinite.ts";
import { isNaN } from "#modules/number/guards/isNaN.ts";
import type { Maybe } from "#types";

/**
 * Returns the value at a truncated index, negative from the end, or `undefined`
 * outside the iterable or for a nullish one, reading it once and holding at
 * most `-index` values.
 *
 * @throws {TypeError} when the source is not iterable.
 * @pure
 */
export function at<Input>(
  iterable: Maybe<Iterable<Input>>,
  index: number,
): Input | undefined {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  const position = isNaN(index) ? 0 : trunc(index);

  if (!isFinite(position)) {
    return;
  }

  return position < 0
    ? atFromEnd(iterable, -position)
    : atFromStart(iterable, position);
}

function atFromStart<Input>(
  iterable: Iterable<Input>,
  position: number,
): Input | undefined {
  let current = 0;

  for (const value of iterable) {
    if (current === position) {
      return value;
    }

    current++;
  }
}

function atFromEnd<Input>(
  iterable: Iterable<Input>,
  distance: number,
): Input | undefined {
  const window = createRingBuffer<Input>(distance);

  for (const value of iterable) {
    window.push(value);
  }

  return window.size < distance ? undefined : window.oldest();
}
