import { isObject } from "#modules/object/guards/isObject.ts";
import { entries } from "#modules/object/utils/entries.ts";
import { finalize } from "#modules/object/utils/finalize.ts";

let defaultTarget: Record<PropertyKey, any> | undefined;

/**
 * The type of `expose`, whose `target` sets the object later calls assign
 * to by default.
 */
export interface Expose extends Function {
  <Pairs extends Record<PropertyKey, any>>(
    pairs: Pairs,
    when?: boolean,
    target?: Record<PropertyKey, any>,
  ): Pairs;
  <Value>(
    name: PropertyKey,
    value: Value,
    when?: boolean,
    target?: Record<PropertyKey, any>,
  ): Value;

  target(target: Record<PropertyKey, any>): void;
}

function doExpose<Pairs extends Record<PropertyKey, any>>(
  pairs: Pairs,
  when?: boolean,
  target?: Record<PropertyKey, any>,
): Pairs;
function doExpose<Value>(
  name: PropertyKey,
  value: Value,
  when?: boolean,
  target?: Record<PropertyKey, any>,
): Value;
function doExpose(
  nameOrRecord: PropertyKey | Record<PropertyKey, any>,
  valueOrWhen: unknown,
  whenOrTarget?: boolean | Record<PropertyKey, any>,
  target?: any,
): unknown {
  if (isObject(nameOrRecord)) {
    for (const [k, v] of entries(nameOrRecord)) {
      doExpose(
        k,
        v,
        valueOrWhen as boolean,
        isObject(whenOrTarget) ? whenOrTarget : undefined,
      );
    }

    return nameOrRecord;
  }

  if (whenOrTarget ?? true) {
    const receiver = target ?? defaultTarget ?? globalThis;

    receiver[nameOrRecord] = valueOrWhen;
  }

  return valueOrWhen;
}

/**
 * Assigns a value, or each pair of an object, to `target`, `globalThis` by
 * default, unless `when` is `false`; returns the value or the pairs either way.
 *
 * @effectful
 */
export const expose: Expose = /* @__PURE__ */ finalize(doExpose, {
  target(target: Record<PropertyKey, any>) {
    defaultTarget = target;
  },
});
