import { afterEach, expect, test, vi } from "vitest";

import { random } from "@auaust/toolkit";
import { randomUint32 } from "@auaust/toolkit/random";

import { mockRandomWords } from "#tests/doubles/mockRandomWords.ts";

afterEach(() => {
  vi.restoreAllMocks();
});

test("propagates a failure of the first fill, then draws from the host again", () => {
  const error = new Error("Host generator unavailable.");

  vi.spyOn(globalThis.crypto, "getRandomValues")
    .mockImplementationOnce(() => {
      throw error;
    })
    .mockImplementation((array) => {
      if (array instanceof Uint32Array) {
        array.fill(7);
      }

      return array;
    });

  expect(() => randomUint32()).toThrow(error);
  expect(randomUint32()).toBe(7);
});

test("exports the secure word generator through both public surfaces", () => {
  const spy = mockRandomWords(0, 0xffffffff);

  expect(random.randomUint32).toBe(randomUint32);
  expect(randomUint32()).toBe(0);
  expect(randomUint32()).toBe(0xffffffff);
  expect(spy).toHaveBeenCalledTimes(1);
});
