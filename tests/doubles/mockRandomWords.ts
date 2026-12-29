import { vi } from "vitest";

import { randomUint32 } from "@auaust/toolkit/random";

/**
 * Makes the next draws return `words`, then zeros.
 */
export function mockRandomWords(...words: number[]) {
  drainBufferedWords();

  return spyOnFills((array) => {
    array.fill(0);
    array.set(words.splice(0, array.length));
  });
}

/**
 * Draws the words `randomUint32` holds, so its next draw asks the host.
 */
function drainBufferedWords(): void {
  const sizes: number[] = [];

  const spy = spyOnFills((array) => {
    sizes.push(array.length);
  });

  while (sizes.length === 0) {
    randomUint32();
  }

  const [size = 0] = sizes;

  for (let drawn = 1; drawn < size; drawn++) {
    randomUint32();
  }

  spy.mockRestore();
}

function spyOnFills(fill: (array: Uint32Array) => void) {
  return vi
    .spyOn(globalThis.crypto, "getRandomValues")
    .mockImplementation((array) => {
      if (!(array instanceof Uint32Array)) {
        throw new TypeError("Expected a Uint32Array.");
      }

      fill(array);

      return array;
    });
}
