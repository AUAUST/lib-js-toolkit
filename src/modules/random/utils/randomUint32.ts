import { uint32Source } from "#modules/random/internals/uint32Source.ts";

const draw = /* @__PURE__ */ uint32Source();

/**
 * Returns an integer in [0, 2 ** 32), from buffered `crypto.getRandomValues`
 * fills and as secure as the host's. A process restored from a snapshot replays
 * the words its buffer held.
 *
 * @observing
 */
export function randomUint32(): number {
  return draw();
}
