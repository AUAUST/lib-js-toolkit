import { toFunction } from "#modules/function/utils/toFunction.ts";
import { keys } from "#modules/object/utils/keys.ts";
import type { Callee, CallReturnType } from "#types";

/**
 * Replaces the value of each own enumerable string key in place and
 * returns the target.
 *
 * @confined
 */
export function transformValues<Target extends object>(target: Target): Target;
export function transformValues<
  Target extends object,
  Transformer extends Callee<
    any,
    [
      value: Target[keyof Target],
      key: keyof Target,
      /** @internal */
      sourceKey: keyof Target,
    ]
  >,
>(
  target: Target,
  transformer: Transformer,
): {
  [Key in keyof Target]: CallReturnType<Transformer>;
};
export function transformValues(
  target: Record<string, any>,
  transformer?: Callee<any, [value: any, key: PropertyKey, sourceKey: string]>,
): Record<string, any>;
export function transformValues(target: any, transform?: Callee) {
  if (!transform) {
    return target;
  }

  const transformer = toFunction(transform);

  for (const key of keys(target)) {
    target[key] = transformer(target[key], key, key);
  }

  return target;
}
