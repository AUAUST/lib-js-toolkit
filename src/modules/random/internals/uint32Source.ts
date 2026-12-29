import { unreachable } from "#modules/function/utils/unreachable.ts";
import { clamp } from "#modules/math/utils/clamp.ts";

const maxSize = 16_384;

/**
 * Returns a generator of secure words, asking the host for `fillSize()` of them
 * whenever those it holds run out.
 *
 * @pure
 */
export function uint32Source(fillSize: () => number = () => 256): () => number {
  let storage = new Uint32Array(0);
  let buffer = storage;
  let index = 0;

  /** @observing */
  function next(): number {
    if (index >= buffer.length) {
      const size = clamp(fillSize(), 1, maxSize);

      if (size > storage.length) {
        storage = new Uint32Array(size);
      }

      const words = storage.subarray(0, size);

      crypto.getRandomValues(words);
      buffer = words;
      index = 0;
    }

    return buffer[index++] ?? unreachable("The random buffer is empty.");
  }

  return next;
}
