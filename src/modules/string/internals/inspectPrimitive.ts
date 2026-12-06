import { isBoolean } from "#modules/boolean/guards/isBoolean.ts";
import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isBigInt } from "#modules/guard/guards/isBigInt.ts";
import { isSymbol } from "#modules/guard/guards/isSymbol.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";
import { isString } from "#modules/string/guards/isString.ts";
import { ownDataValue } from "#modules/string/internals/ownDataValue.ts";

/**
 * Renders a primitive or a function for `inspect`; any other object as
 * `[Uninspectable]`.
 *
 * @pure
 */
export function inspectPrimitive(
  value: unknown,
  maxStringLength: number,
): string {
  if (value == null || isBoolean(value) || isNumber(value)) {
    return value === 0 && 1 / value < 0 ? "-0" : String(value);
  }

  if (isBigInt(value)) {
    return `${String(value)}n`;
  }

  if (isSymbol(value)) {
    return `Symbol(${value.description ?? ""})`;
  }

  if (isString(value)) {
    return quote(value, maxStringLength);
  }

  return isFunction(value) ? inspectFunction(value) : "[Uninspectable]";
}

function inspectFunction(value: object) {
  const name = ownDataValue(value, "name");

  return isString(name) && name
    ? `[Function ${name}]`
    : "[Function (anonymous)]";
}

function quote(value: string, maxLength: number) {
  if (value.length <= maxLength) {
    return JSON.stringify(value);
  }

  const kept = JSON.stringify(value.slice(0, maxLength)).slice(0, -1);

  return `${kept}..." (+${value.length - maxLength} chars)`;
}
