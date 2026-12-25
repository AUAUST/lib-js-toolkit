import { join } from "#modules/array/utils/join.ts";
import { map } from "#modules/array/utils/map.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";
import { keys } from "#modules/object/utils/keys.ts";
import {
  combiningMarkPattern,
  unaccentLigatures,
} from "#modules/string/constants";
import { escapeRegExp } from "#modules/string/utils/escapeRegExp.ts";
import type { Maybe } from "#types";

const unaccentPattern = /* @__PURE__ */ createUnaccentPattern();

/**
 * Removes diacritics by decomposing the string to NFD and dropping combining
 * marks, and spells out ligatures such as `Œ` and `ß`; a nullish string
 * returns `undefined`.
 *
 * @pure
 * @native variant String.prototype.normalize
 */
export function unaccent(string: string): string;
export function unaccent(string: null | undefined): undefined;
export function unaccent(string: Maybe<string>): string | undefined;
export function unaccent(string: Maybe<string>): string | undefined {
  if (string != null) {
    return string.normalize("NFD").replace(unaccentPattern, (match) => {
      return getOwn<string>(unaccentLigatures, match) ?? "";
    });
  }
}

function createUnaccentPattern(): RegExp {
  const ligatures = map(keys(unaccentLigatures), (ligature) => {
    return escapeRegExp(ligature);
  });

  return new RegExp(
    join([combiningMarkPattern.source, ...ligatures], "|"),
    "gu",
  );
}
