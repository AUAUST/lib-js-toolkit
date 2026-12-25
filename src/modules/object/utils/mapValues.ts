import { toFunction } from "#modules/function/utils/toFunction.ts";
import { ownEnumerableKeys } from "#modules/object/utils/ownEnumerableKeys.ts";
import { toNullPrototype } from "#modules/object/utils/toNullPrototype.ts";
import type { MappedSource } from "#modules/object/utils/mapKeys.ts";
import type { Callee, ObjectKey, ObjectValue } from "#types";

/**
 * Copies own enumerable properties, string and symbol keyed, into a
 * null-prototype record of writable transformed values. Arrays and strings
 * produce indexed records.
 *
 * @pure
 */
export function mapValues<Source extends readonly unknown[] | string>(
  source: Source,
  transformer?: undefined,
): MappedSource<Source, false>;
export function mapValues<Source extends object>(
  source: Source,
  transformer?: undefined,
): { [Key in keyof Source]: Source[Key] };
export function mapValues<Source>(
  source: Source,
  transformer?: undefined,
): MappedSource<Source, false>;
export function mapValues<Source extends readonly unknown[] | string, Return>(
  source: Source,
  transformer: Callee<
    Return,
    [
      value: ObjectValue<Source>,
      key: ObjectKey<Source>,
      sourceKey: ObjectKey<Source>,
    ]
  >,
): { [Key in keyof MappedSource<Source, false>]: Return };
export function mapValues<Source extends object, Return>(
  source: Source,
  transformer: Callee<
    Return,
    [value: Source[keyof Source], key: keyof Source, sourceKey: keyof Source]
  >,
): { -readonly [Key in keyof Source]: Return };
export function mapValues(
  source: Record<string, any>,
  transformer?: Callee<any, [value: any, key: PropertyKey, sourceKey: string]>,
): Record<string, any>;
export function mapValues(source: any, transform: Callee = (value) => value) {
  const result = toNullPrototype<Record<PropertyKey, any>>();

  const transformer = toFunction(transform);

  const sourceKeys = source == null
    ? []
    : ownEnumerableKeys<Record<PropertyKey, any>>(source);

  for (const key of sourceKeys) {
    result[key] = transformer(source[key], key, key);
  }

  return result;
}
