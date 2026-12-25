import { isPlainObject } from "#modules/object/guards/isPlainObject.ts";
import type { OptionsOrField, UnknownFn } from "#types";

/**
 * Whether a member of `Value` may be a plain object: one an empty object fits,
 * or an object type declaring no method, arrays aside.
 */
type AcceptsPlainObject<Value> = true extends (
  Value extends object
    ? Value extends readonly unknown[] | UnknownFn
      ? false
      : {} extends Value
        ? true
        : true extends {
              [Key in keyof Value]-?: Value[Key] extends UnknownFn
                ? true
                : never;
            }[keyof Value]
          ? false
          : true
    : {} extends Value
      ? true
      : false
)
  ? true
  : false;

/**
 * The fields of `Options` that may stand for the whole options: none unless every
 * field is optional, and none whose value may be a plain object.
 */
type CanonicalField<Options> = {} extends Options
  ? {
      [Field in keyof Options]-?: AcceptsPlainObject<
        NonNullable<Options[Field]>
      > extends true
        ? never
        : Field;
    }[keyof Options]
  : never;

/**
 * Resolves an options object or its canonical `field` value alone into the
 * options object: `{}` for `undefined`, the value itself when it is a plain
 * object, otherwise `{ [field]: value }`.
 *
 * @pure
 */
export function resolveOptions<Options, Field extends CanonicalField<Options>>(
  value: OptionsOrField<Options, Field> | undefined,
  field: Field,
): Options;
export function resolveOptions(value: unknown, field: PropertyKey): object {
  if (value === undefined) {
    return {};
  }

  return isPlainObject(value) ? value : { [field]: value };
}
