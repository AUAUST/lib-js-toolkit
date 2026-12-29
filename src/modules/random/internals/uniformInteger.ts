import { uint32sPerInteger } from "#modules/random/internals/uint32sPerInteger.ts";

/** @pure */
export function uniformInteger(
  min: number,
  max: number,
  nextUint32: () => number,
): number {
  const range = max - min + 1;
  const isSingleWord = uint32sPerInteger(min, max) === 1;
  const span = isSingleWord ? 2 ** 32 : 2 ** 53;

  let value: number;
  let offset: number;

  do {
    value = isSingleWord
      ? nextUint32()
      : (nextUint32() >>> 11) * 2 ** 32 + nextUint32();

    offset = value % range;
  } while (value - offset > span - range);

  return min + offset;
}
