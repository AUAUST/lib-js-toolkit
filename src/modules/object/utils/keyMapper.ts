import { isCallable } from "#modules/function/guards/isCallable.ts";
import { toFunction } from "#modules/function/utils/toFunction.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import type { Callee, CallParameters, CallReturnType, Maybe } from "#types";

/**
 * What a key maps to: a new key, `true` to keep it, `false` or a nullish
 * value to drop it.
 */
export type KeyMapping<NewKey extends PropertyKey = PropertyKey> = Maybe<
  NewKey | boolean
>;

/**
 * What each key maps to; a key it does not hold is kept.
 */
export type KeyMap<
  Key extends PropertyKey = PropertyKey,
  NewKey extends PropertyKey = PropertyKey,
> = Partial<Record<Key, KeyMapping<NewKey>>>;

/**
 * Computes what a key maps to from the key and its value.
 */
export type KeyMapper<
  Key extends PropertyKey = PropertyKey,
  Value = unknown,
  NewKey extends PropertyKey = PropertyKey,
> = (key: Key, value: Value) => KeyMapping<NewKey>;

/**
 * `Key` as a property holds it: numbers become strings.
 */
export type NormalizedKey<Key> = Key extends number ? `${Key}` : Key;

/**
 * `Mapping` with numeric keys as strings.
 */
export type NormalizedKeyMapping<Mapping> = Mapping extends number
  ? `${Mapping}`
  : Mapping;

/**
 * Resolves a map or a function to a key mapper returning numeric keys as strings.
 * Without one, or for a key the map does not own, it returns `true`.
 *
 * @pure
 */
export function keyMapper(): (key: PropertyKey, value: unknown) => true;
export function keyMapper<Mapper extends Callee<KeyMapping>>(
  mapper: Mapper,
): (
  ...args: CallParameters<Mapper>
) => NormalizedKeyMapping<CallReturnType<Mapper>>;
export function keyMapper<
  Key extends PropertyKey,
  NewKey extends PropertyKey = PropertyKey,
>(
  map: KeyMap<Key, NewKey>,
): KeyMapper<Key, unknown, NormalizedKey<NewKey> & PropertyKey>;
export function keyMapper<
  Key extends PropertyKey = PropertyKey,
  Value = unknown,
  NewKey extends PropertyKey = PropertyKey,
>(
  mapper?:
    KeyMap<Key, NewKey> | Callee<KeyMapping<NewKey>, [key: Key, value: Value]>,
): KeyMapper<Key, Value, NormalizedKey<NewKey> & PropertyKey>;
export function keyMapper(
  mapper?: KeyMap | Callee<KeyMapping, [key: PropertyKey, value: any]>,
): KeyMapper<PropertyKey, any> {
  if (mapper == null) {
    return () => true;
  }

  if (isCallable(mapper)) {
    const resolved = toFunction(mapper);

    return function (...args: [any, any]) {
      const result = resolved(...args);

      if (isNumber(result)) {
        return String(result);
      }

      return result;
    };
  }

  return function (key: PropertyKey) {
    if (hasOwn(mapper, key)) {
      const result = mapper[key];

      if (isNumber(result)) {
        return String(result);
      }

      return result;
    }

    return true;
  };
}
