import { createTagPreset } from "@auaust/engrenage/docs";

import { createPatternSchema } from "#tooling/tags/utils/createPatternSchema.ts";

const name = String.raw`[A-Za-z_$][\w$]*`;
const number = String.raw`-?(?:0|[1-9]\d*)(?:\.\d*[1-9])?`;

/**
 * Declares `@native`: the builtin a helper relates to, as a modifier then the
 * builtin's dotted global path, ending in `.call` for a method borrowed for
 * any value, as `Object.prototype.toString.call`. An instance method may end
 * with the literal numbers it is called with, as `Array.prototype.at(-1)`:
 * the helper covers that call alone and takes none of them, and no other
 * helper is offered for it.
 *
 * - `equal`: the helper gives the same result, errors and effects.
 * - `nullsafe`: as `equal`, and a nullish input gives `undefined`.
 * - `variant`: anything differs.
 *
 * A modifier claims this only for calls the builtin's types accept and whose
 * arguments the helper's parameters take, on functions without toolkit's
 * `callable` protocol; a callback fits when it takes no more arguments than the
 * helper passes it. Inputs only the helper accepts leave the modifier unchanged.
 */
export const native = createTagPreset({
  name: "native",
  body: "text",
  scope: "export",
  multiple: false,
  output: "public",
  schema: createPatternSchema(
    new RegExp(
      String.raw`^(?:equal|nullsafe|variant) (?:${name}(?:\.${name})*|${name}\.prototype\.${name}\(${number}(?:, ${number})*\))$`,
      "u",
    ),
    "`<equal|nullsafe|variant> <builtin path>`, such as `equal Array.prototype.map` or `nullsafe Array.prototype.at(-1)`",
  ),
});
