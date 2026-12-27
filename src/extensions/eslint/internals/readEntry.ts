import * as toolkit from "@auaust/toolkit";

import { isObject } from "#modules/object/guards/isObject.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";
import { isString } from "#modules/string/guards/isString.ts";

/**
 * Reads what importing `specifier` gives when it is an entry of toolkit; a flat
 * module, as `general`, gives the root entry, which holds all its exports.
 */
export function readEntry(specifier: unknown): object | undefined {
  if (specifier === __NAME__) {
    return toolkit;
  }

  const prefix = `${__NAME__}/`;

  if (!isString(specifier) || !specifier.startsWith(prefix)) {
    return;
  }

  const module: unknown = getOwn(toolkit, specifier.slice(prefix.length));

  return isObject(module) ? module : toolkit;
}
