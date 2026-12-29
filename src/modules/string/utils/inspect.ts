import { isArray } from "#modules/array/guards/isArray.ts";
import { min } from "#modules/math/utils/min.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { inspectCollection } from "#modules/string/internals/inspectCollection.ts";
import { inspectFields } from "#modules/string/internals/inspectFields.ts";
import { inspectLeaf } from "#modules/string/internals/inspectLeaf.ts";
import { inspectList } from "#modules/string/internals/inspectList.ts";
import { inspectPrimitive } from "#modules/string/internals/inspectPrimitive.ts";
import { inspectProperty } from "#modules/string/internals/inspectProperty.ts";
import { ownDataValue } from "#modules/string/internals/ownDataValue.ts";
import type { InspectContext } from "#modules/string/internals/InspectContext.ts";
import type { InspectOptions } from "#modules/string/types";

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

    return inspectPrimitive(value, context.maxStringLength);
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

  const leaf = array ? undefined : inspectLeaf(value, context.maxStringLength);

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
      inspectFields(value, level, collapsed, context)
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
    items.push(inspectProperty(value, String(index), level, context));
  }

  return inspectList(items, size - shown, false);
}
