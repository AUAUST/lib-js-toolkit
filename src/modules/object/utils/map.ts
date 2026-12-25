import { toFunction } from "#modules/function/utils/toFunction.ts";
import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { resolveMappedKey } from "#modules/object/internals/resolveMappedKey.ts";
import { keyMapper } from "#modules/object/utils/keyMapper.ts";
import {
  mapKeys,
  type FunctionMappedKey,
  type MappedSource,
  type MappedSourceKey,
  type MappedSourceValue,
  type RecordMappedKey,
} from "#modules/object/utils/mapKeys.ts";
import { mapValues } from "#modules/object/utils/mapValues.ts";
import { ownEnumerableKeys } from "#modules/object/utils/ownEnumerableKeys.ts";
import { toNullPrototype } from "#modules/object/utils/toNullPrototype.ts";
import type {
  Callee,
  CallReturnType,
  ObjectKey,
  ObjectValue,
  ToRecordKey,
} from "#types";

/**
 * Copies own enumerable properties, string and symbol keyed, into a
 * null-prototype record, optionally mapping keys and values. Arrays produce
 * records of indexed values.
 *
 * @pure
 */
export function map<Source extends Record<string, any>>(
  source: Source,
  map?: undefined,
  transformer?: undefined,
): MappedSource<Source>;
export function map<Items extends readonly unknown[], Return>(
  source: Items,
  map: undefined,
  transformer: Callee<
    Return,
    [
      value: ObjectValue<Items>,
      key: ObjectKey<Items>,
      sourceKey: ObjectKey<Items>,
    ]
  >,
): { [Key in keyof MappedSource<Items, false>]: Return };
export function map<Source extends object, Return>(
  source: Source,
  map: undefined,
  transformer: Callee<
    Return,
    [value: Source[keyof Source], key: keyof Source, sourceKey: keyof Source]
  >,
): { -readonly [Key in keyof Source]: Return };
export function map<
  Source extends Record<string, any>,
  Map extends Partial<Record<keyof MappedSource<Source>, PropertyKey | false>>,
>(
  source: Source,
  map: Map,
  transformer?: undefined,
): {
  [
    Key in keyof MappedSource<Source> as RecordMappedKey<Key, Map>
  ]: MappedSource<Source>[Key];
};
export function map<
  Source extends Record<string, any>,
  Mapper extends Callee<
    PropertyKey | boolean | null | undefined,
    [key: MappedSourceKey<Source>, value: MappedSourceValue<Source>]
  >,
>(
  source: Source,
  mapper: Mapper,
): Record<
  ToRecordKey<FunctionMappedKey<MappedSource<Source>, Mapper>>,
  MappedSourceValue<Source>
>;
export function map<
  Source extends Record<string, any>,
  Mapper extends Callee<
    PropertyKey | boolean | null | undefined,
    [key: MappedSourceKey<Source>, value: MappedSourceValue<Source>]
  >,
  Transformer extends Callee<
    any,
    [
      value: MappedSourceValue<Source>,
      key: ToRecordKey<FunctionMappedKey<MappedSource<Source>, Mapper>>,
      sourceKey: MappedSourceKey<Source>,
    ]
  >,
>(
  source: Source,
  mapper: Mapper,
  transformer: Transformer,
): Record<
  ToRecordKey<FunctionMappedKey<MappedSource<Source>, Mapper>>,
  CallReturnType<Transformer>
>;
export function map<
  Source extends Record<string, any>,
  Map extends
    | Partial<Record<keyof MappedSource<Source>, PropertyKey | false>>
    | undefined,
  Transformer extends Callee<
    any,
    [
      value: MappedSourceValue<Source>,
      key: RecordMappedKey<keyof MappedSource<Source>, Map>,
      sourceKey: MappedSourceKey<Source>,
    ]
  >,
>(
  source: Source,
  map?: Map,
  transformer?: Transformer,
): {
  [
    Key in keyof MappedSource<Source> as RecordMappedKey<Key, Map>
  ]: CallReturnType<Transformer>;
};
export function map(
  source: Record<string, any>,
  mapper?:
    | Record<string, PropertyKey | false>
    | Callee<PropertyKey | boolean | undefined, [key: string, value: any]>,
  transformer?: Callee<any, [value: any, key: PropertyKey, sourceKey: string]>,
): Record<string, any>;
export function map(
  source: Record<string, any>,
  map?:
    | Record<string, PropertyKey | false>
    | Callee<PropertyKey | boolean | undefined, [key: string, value: any]>,
  transform?: Callee,
) {
  if (!map && transform && isContainer(source)) {
    return mapValues(source, transform);
  }

  if (!isObject(source)) {
    return source;
  }

  if (!transform) {
    return mapKeys(source, map);
  }

  const mapper = keyMapper(map);

  const transformer = toFunction(transform);

  const mapped = toNullPrototype<Record<PropertyKey, any>>();

  for (const key of ownEnumerableKeys(source)) {
    const actualKey = resolveMappedKey(mapper(key, source[key]), key);

    if (actualKey === undefined) {
      continue;
    }

    mapped[actualKey] = transformer(source[key], actualKey, key);
  }

  return mapped;
}
