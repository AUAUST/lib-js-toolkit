import { from } from "#modules/array/utils/from.ts";
import { isString } from "#modules/string/guards/isString.ts";
import { digestMd5Words } from "#modules/string/internals/digestMd5Words.ts";

/*
 * A JavaScript implementation of the RSA Data Security, Inc. MD5 Message
 * Digest Algorithm, as defined in RFC 1321.
 * Version 2.2 Copyright (C) Paul Johnston 1999 - 2009
 * Other contributors: Greg Holt, Andrew Kepert, Ydnar, Lostinet
 * Distributed under the BSD License
 * See http://pajhome.org.uk/crypt/md5 for more info.
 */

/**
 * Returns the MD5 digest of the string's UTF-8 bytes in lowercase hexadecimal.
 * Not fit for security.
 *
 * @throws {TypeError} when the input is not a string.
 * @see https://github.com/enyo/md5/blob/master/index.js
 * @pure
 */
export function md5(input: string): string {
  // @debt Hand-rolls `assertString`; adopting it throws an `AssertionError` (still a `TypeError`), an observable change for a changeset.
  if (!isString(input)) {
    throw new TypeError("Input must be a string");
  }

  const bytes = string2rstrUtf8(input);
  const digest = digestMd5Words(rstr2binl(bytes), bytes.length * 8);

  return rstr2hex(binl2rstr(digest));
}

function rstr2hex(input: string): string {
  const hex = "0123456789abcdef";

  let output = "";
  let x;

  for (let index = 0; index < input.length; index++) {
    x = input.charCodeAt(index);
    output += hex.charAt((x >>> 4) & 0x0f) + hex.charAt(x & 0x0f);
  }

  return output;
}

function string2rstrUtf8(input: string): string {
  let output = "";

  for (const character of input) {
    output += encodeCodePoint(character.codePointAt(0)!);
  }

  return output;
}

function encodeCodePoint(x: number): string {
  if (x <= 0x7f) {
    return String.fromCharCode(x);
  }

  if (x <= 0x7ff) {
    return String.fromCharCode(0xc0 | ((x >>> 6) & 0x1f), 0x80 | (x & 0x3f));
  }

  if (x <= 0xffff) {
    return String.fromCharCode(
      0xe0 | ((x >>> 12) & 0x0f),
      0x80 | ((x >>> 6) & 0x3f),
      0x80 | (x & 0x3f),
    );
  }

  return String.fromCharCode(
    0xf0 | ((x >>> 18) & 0x07),
    0x80 | ((x >>> 12) & 0x3f),
    0x80 | ((x >>> 6) & 0x3f),
    0x80 | (x & 0x3f),
  );
}

function rstr2binl(input: string): number[] {
  const output = from<number>({
    length: input.length >> 2,
  });

  for (let index = 0; index < output.length; index++) {
    output[index] = 0;
  }

  for (let index = 0; index < input.length * 8; index += 8) {
    output[index >> 5] |= (input.charCodeAt(index / 8) & 0xff) << (index % 32);
  }

  return output;
}

function binl2rstr(input: number[]): string {
  let output = "";

  for (let index = 0; index < input.length * 32; index += 8) {
    output += String.fromCharCode((input[index >> 5] >>> (index % 32)) & 0xff);
  }

  return output;
}
