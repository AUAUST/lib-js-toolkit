import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isSymbol } from "#modules/guard/guards/isSymbol.ts";
import { isString } from "#modules/string/guards/isString.ts";
import { inspectList } from "#modules/string/internals/inspectList.ts";
import { inspectProperty } from "#modules/string/internals/inspectProperty.ts";
import { ownDataValue } from "#modules/string/internals/ownDataValue.ts";
import type { InspectContext } from "#modules/string/internals/InspectContext.ts";

const identifierPattern = /^[A-Za-z_$][\w$]*$/;

/**
 * Renders any object for `inspect` by its constructor's name and own enumerable
 * properties, by its name alone when `collapsed`.
 *
 * @confined
 */
export function inspectFields(
  value: object,
  level: number,
  collapsed: boolean,
  context: InspectContext,
): string {
  const prototype = Reflect.getPrototypeOf(value);
  const name = prototype && constructorName(prototype);

  if (collapsed) {
    return prototype ? (name ?? "Object") : "[null prototype]";
  }

  const keys = Reflect.ownKeys(value).filter((key) => {
    return Reflect.getOwnPropertyDescriptor(value, key)?.enumerable;
  });

  const items = keys.slice(0, context.maxItems).map((key) => {
    return `${renderKey(key)}: ${inspectProperty(value, key, level, context)}`;
  });

  const list = inspectList(items, keys.length - items.length, true);

  if (!prototype) {
    return `[null prototype] ${list}`;
  }

  return name && name !== "Object" ? `${name} ${list}` : list;
}

function renderKey(key: PropertyKey) {
  if (isSymbol(key)) {
    return `[Symbol(${key.description ?? ""})]`;
  }

  const text = String(key);

  return identifierPattern.test(text) ? text : JSON.stringify(text);
}

function constructorName(prototype: object) {
  const constructor = ownDataValue(prototype, "constructor");

  if (!isFunction(constructor)) {
    return;
  }

  const name = ownDataValue(constructor, "name");

  return isString(name) && name ? name : undefined;
}
