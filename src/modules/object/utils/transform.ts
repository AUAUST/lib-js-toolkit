import { toFunction } from "#modules/function/utils/toFunction.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { remapKeys } from "#modules/object/internals/remapKeys.ts";
import { keyMapper } from "#modules/object/utils/keyMapper.ts";
import { toNullPrototype } from "#modules/object/utils/toNullPrototype.ts";
import { transformKeys } from "#modules/object/utils/transformKeys.ts";
import { transformValues } from "#modules/object/utils/transformValues.ts";
import type {
  FunctionMappedKey,
  RecordMappedKey,
} from "#modules/object/utils/mapKeys.ts";
import type { Callee, CallReturnType } from "#types";

/**
 * Remaps own enumerable string keys in place, then their values, given with
 * the new and source keys; returns the target. A key mapped to `false` or
 * nullish is deleted.
 *
 * @pure
 */
export function transform<Target extends Record<string, any>>(
  target: Target,
): Target;
export function transform<
  Target extends Record<string, any>,
  Map extends Partial<Record<keyof Target, PropertyKey | boolean>>,
>(
  target: Target,
  map: Map,
): {
  [K in keyof Target as RecordMappedKey<K, Map>]: Target[K];
};
export function transform<
  Target extends Record<string, any>,
  Mapper extends Callee<
    PropertyKey | boolean | undefined,
    [key: keyof Target, value: Target[keyof Target]]
  >,
>(
  target: Target,
  mapper: Mapper,
): Record<FunctionMappedKey<Target, Mapper>, Target[keyof Target]>;
export function transform<
  Target extends Record<string, any>,
  Mapper extends Callee<
    PropertyKey | boolean | undefined,
    [key: keyof Target, value: Target[keyof Target]]
  >,
  Transformer extends Callee<
    any,
    [
      value: Target[keyof Target],
      key: FunctionMappedKey<Target, Mapper>,
      sourceKey: keyof Target,
    ]
  >,
>(
  target: Target,
  mapper: Mapper,
  transformer: Transformer,
): Record<FunctionMappedKey<Target, Mapper>, CallReturnType<Transformer>>;
export function transform<
  Target extends Record<string, any>,
  Map extends Partial<Record<keyof Target, PropertyKey | boolean>> | undefined,
  Transformer extends Callee<
    any,
    [
      value: Target[keyof Target],
      key: RecordMappedKey<keyof Target, Map>,
      sourceKey: keyof Target,
    ]
  >,
>(
  target: Target,
  map?: Map,
  transformer?: Transformer,
): {
  [K in keyof Target as RecordMappedKey<K, Map>]: CallReturnType<Transformer>;
};
export function transform(
  target: Record<string, any>,
  mapper?:
    | Record<string, PropertyKey | boolean>
    | Callee<PropertyKey | boolean | undefined, [key: string, value: any]>,
  transformer?: Callee<any, [value: any, key: PropertyKey, sourceKey: string]>,
): Record<string, any>;
export function transform(
  target: Record<PropertyKey, any>,
  map?:
    | Record<string, PropertyKey | boolean>
    | Callee<PropertyKey | boolean | undefined, [key: string, value: any]>,
  transform?: Callee<any, [value: any, key: PropertyKey, sourceKey: string]>,
) {
  if (!isObject(target)) {
    return target;
  }

  if (!transform) {
    return transformKeys(target, map);
  }

  if (!map) {
    return transformValues(target, transform);
  }

  const originals = toNullPrototype(target);

  const mapper = keyMapper(map);

  const transformer = toFunction(transform);

  return remapKeys(target, originals, mapper, transformer);
}
