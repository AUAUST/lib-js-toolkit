import { resolveMappedKey } from "#modules/object/internals/resolveMappedKey.ts";
import { keyMapper } from "#modules/object/utils/keyMapper.ts";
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
 * Projects copied properties into a record, excluding array methods and metadata.
 */
export type MappedSource<
  Source,
  IncludeSymbols extends boolean = true,
> = Source extends readonly unknown[]
  ? number extends Source["length"]
    ? Record<`${number}`, Source[number]>
    : {
        [
          Key in keyof Source as Key extends `${number}` ? Key : never
        ]: Source[Key];
      }
  : Source extends string
    ? Record<`${number}`, string>
    : Source extends object
      ? {
          [
            Key in keyof Source as Key extends symbol
              ? IncludeSymbols extends true
                ? Key
                : never
              : Key
          ]: Source[Key];
        }
      : {};

type MappedSymbol<Source> = Extract<keyof MappedSource<Source>, symbol>;

/**
 * A key the mapped forms visit: own enumerable, string or symbol.
 */
export type MappedSourceKey<Source> = ObjectKey<Source> | MappedSymbol<Source>;

/**
 * The value of a key the mapped forms visit.
 */
export type MappedSourceValue<Source> =
  | ObjectValue<Source>
  | MappedSource<Source>[MappedSymbol<Source>];

type NormalizedMap<Map> = {
  [
    Key in keyof Map as Key extends PropertyKey ? ToRecordKey<Key> : never
  ]: Map[Key];
};

/**
 * `Key` when `Map` may not hold it, its member being optional or read through an
 * index signature, `never` otherwise.
 */
type UnmappedKey<Key extends PropertyKey, Map> = {} extends {
  [Name in keyof Map as Key extends Name ? Name : never]: Map[Name];
}
  ? Key
  : never;

type ResolvedKey<Key extends PropertyKey, Mapping> = Mapping extends true
  ? Key
  : Mapping extends PropertyKey
    ? ToRecordKey<Mapping>
    : never;

type NormalizedMappedKey<Key extends PropertyKey, Map> =
  | UnmappedKey<Key, Map>
  | (Key extends keyof Map ? ResolvedKey<Key, Map[Key]> : never);

/**
 * The key `Map` gives `Key`: itself when mapped to `true` or possibly unmapped,
 * `never` when mapped to `false` or a nullish value.
 */
export type RecordMappedKey<Key, Map> = Key extends PropertyKey
  ? Map extends object
    ? NormalizedMappedKey<ToRecordKey<Key>, NormalizedMap<Map>>
    : ToRecordKey<Key>
  : never;

/**
 * The keys a mapping function can give, those of `Source` included when it
 * can return `true`.
 */
export type FunctionMappedKey<Source, Mapper extends Callee> =
  | Exclude<CallReturnType<Mapper>, false | true | null | undefined>
  | (true extends CallReturnType<Mapper> ? keyof Source : never);

/**
 * Copies own enumerable properties, string and symbol keyed, into a null-prototype
 * record, under the key the mapper gives each when there is one. Arrays produce
 * records of indexed values.
 *
 * @pure
 */
export function mapKeys<Source extends object>(
  source: Source,
  map?: undefined,
): MappedSource<Source>;
export function mapKeys<
  Source extends object,
  Map extends Partial<Record<keyof MappedSource<Source>, PropertyKey | false>>,
>(
  source: Source,
  map: Map,
): {
  [
    Key in keyof MappedSource<Source> as RecordMappedKey<Key, Map>
  ]: MappedSource<Source>[Key];
};
export function mapKeys<
  Source extends object,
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
export function mapKeys(
  source: Record<string, any>,
  map?:
    | Record<string, PropertyKey | false>
    | Callee<PropertyKey | boolean | undefined, [key: string, value: any]>,
): Record<string, any>;
export function mapKeys(source: any, map?: any) {
  if (!map) {
    return toNullPrototype(source);
  }

  const result = toNullPrototype<Record<PropertyKey, any>>();

  const mapper = keyMapper(map);

  const sourceKeys = source == null
    ? []
    : ownEnumerableKeys<Record<string, any>>(source);

  for (const key of sourceKeys) {
    const value = source[key];

    const mappedKey = resolveMappedKey(mapper(key, value), key);

    if (mappedKey === undefined) {
      continue;
    }

    result[mappedKey] = value;
  }

  return result;
}
