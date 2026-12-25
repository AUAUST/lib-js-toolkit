import { remapKeys } from "#modules/object/internals/remapKeys.ts";
import { keyMapper } from "#modules/object/utils/keyMapper.ts";
import type {
  FunctionMappedKey,
  RecordMappedKey,
} from "#modules/object/utils/mapKeys.ts";
import type { Callee } from "#types";

/**
 * Remaps own enumerable string keys in place and returns the target. A key mapped
 * to `false` or nullish is deleted; one the map does not own stays.
 *
 * @pure
 */
export function transformKeys<Target extends object>(target: Target): Target;
export function transformKeys<
  Target extends object,
  Map extends Partial<Record<keyof Target, PropertyKey | false>>,
>(
  target: Target,
  map: Map,
): {
  [Key in keyof Target as RecordMappedKey<Key, Map>]: Target[Key];
};
export function transformKeys<
  Target extends object,
  Mapper extends Callee<
    PropertyKey | boolean | null | undefined,
    [key: keyof Target, value: Target[keyof Target]]
  >,
>(
  target: Target,
  mapper: Mapper,
): Record<FunctionMappedKey<Target, Mapper>, Target[keyof Target]>;
export function transformKeys(
  target: Record<string, any>,
  map?:
    | Record<string, PropertyKey | boolean>
    | Callee<PropertyKey | boolean | undefined, [key: string, value: any]>,
): Record<string, any>;
export function transformKeys(target: any, map?: any) {
  if (!map) {
    return target;
  }

  const mapper = keyMapper(map);

  const originals = {
    ...target,
  };

  return remapKeys(target, originals, mapper);
}
