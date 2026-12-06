import { isArray } from "#modules/array/guards/isArray.ts";
import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isSymbol } from "#modules/guard/guards/isSymbol.ts";
import { min } from "#modules/math/utils/min.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { isString } from "#modules/string/guards/isString.ts";
import { inspectCollection } from "#modules/string/internals/inspectCollection.ts";
import { inspectLeaf } from "#modules/string/internals/inspectLeaf.ts";
import { inspectList } from "#modules/string/internals/inspectList.ts";
import { inspectPrimitive } from "#modules/string/internals/inspectPrimitive.ts";
import { ownDataValue } from "#modules/string/internals/ownDataValue.ts";
import type { InspectContext } from "#modules/string/internals/InspectContext.ts";
import type { InspectOptions } from "#modules/string/types/InspectOptions.ts";

const identifierPattern = /^[A-Za-z_$][\w$]*$/;

/**
 * Returns a one-line technical representation of any value for error messages.
 * Always returns, and runs no user code other than the traps of live proxies,
 * which cannot be detected and are read through: getters, conversion hooks and
 * `toJSON` are never invoked; accessors show as `[Getter]`/`[Setter]`, cycles as
 * `[Circular]`, revoked proxies as `Proxy (revoked)` and values whose inspection
 * fails, a failing trap included, as `[Uninspectable]`.
 *
 * @pure
 */
export function inspect(value: unknown, options: InspectOptions = {}): string {
  const context: InspectContext = {
    depth: options.depth ?? 2,
    maxItems: options.maxItems ?? 10,
    maxStringLength: options.maxStringLength ?? 100,
    seen: new Set(),
    render: (child, level) => render(child, level, context),
  };

  return render(value, 0, context);
}

function render(value: unknown, level: number, context: InspectContext) {
  try {
    if (isObject(value)) {
      return renderObject(value, level, context);
    }

    // @debt inspectPrimitive returns undefined only for objects, which its type does not carry, so this fallback is unreachable.
    return (
      inspectPrimitive(value, context.maxStringLength) ?? "[Uninspectable]"
    );
  } catch {
    return "[Uninspectable]";
  }
}

function renderObject(value: object, level: number, context: InspectContext) {
  let array: boolean;

  try {
    array = isArray(value);
  } catch {
    return "Proxy (revoked)";
  }

  const leaf = inspectLeaf(value, context.maxStringLength);

  if (leaf !== undefined) {
    return leaf;
  }

  if (context.seen.has(value)) {
    return "[Circular]";
  }

  const collapsed = level > context.depth;

  context.seen.add(value);

  try {
    if (array) {
      return renderArray(value, level, collapsed, context);
    }

    return (
      inspectCollection(value, level, collapsed, context) ??
      renderPlain(value, level, collapsed, context)
    );
  } finally {
    context.seen.delete(value);
  }
}

function renderArray(
  value: object,
  level: number,
  collapsed: boolean,
  context: InspectContext,
) {
  const length = ownDataValue(value, "length");
  const size = isNumber(length) ? length : 0;

  if (collapsed) {
    return `Array(${size})`;
  }

  const shown = min(size, context.maxItems);
  const items: string[] = [];

  for (let index = 0; index < shown; index++) {
    items.push(renderProperty(value, String(index), level, context));
  }

  return inspectList(items, size - shown, false);
}

function renderPlain(
  value: object,
  level: number,
  collapsed: boolean,
  context: InspectContext,
) {
  const prototype = Reflect.getPrototypeOf(value);
  const name = prototype && constructorName(prototype);

  if (collapsed) {
    return prototype ? (name ?? "Object") : "[null prototype]";
  }

  const keys = Reflect.ownKeys(value).filter((key) => {
    return Reflect.getOwnPropertyDescriptor(value, key)?.enumerable;
  });

  const items = keys.slice(0, context.maxItems).map((key) => {
    return `${renderKey(key)}: ${renderProperty(value, key, level, context)}`;
  });

  const list = inspectList(items, keys.length - items.length, true);

  if (!prototype) {
    return `[null prototype] ${list}`;
  }

  return name && name !== "Object" ? `${name} ${list}` : list;
}

function renderProperty(
  target: object,
  key: PropertyKey,
  level: number,
  context: InspectContext,
) {
  try {
    const descriptor = Reflect.getOwnPropertyDescriptor(target, key);

    if (!descriptor) {
      return "<empty>";
    }

    if (descriptor.get && descriptor.set) {
      return "[Getter/Setter]";
    }

    if (descriptor.get) {
      return "[Getter]";
    }

    return descriptor.set
      ? "[Setter]"
      : render(descriptor.value, level + 1, context);
  } catch {
    return "[Uninspectable]";
  }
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
