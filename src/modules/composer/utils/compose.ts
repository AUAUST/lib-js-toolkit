import { StateError } from "#errors/StateError.ts";
import { isArray } from "#modules/array/guards/isArray.ts";
import { defineProperty } from "#modules/object/utils/defineProperty.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import type { ComposedProperties } from "#modules/composer/utils/properties.ts";
import type { PropertyComposer } from "#modules/composer/utils/property.ts";
import type {
  DefinedProperties,
  Extended,
  Simplify,
  UnionToIntersection,
} from "#types";

/**
 * An entry `compose` defines, a list of entries, or a skipped falsy entry.
 */
export type CompositionInput =
  | PropertyComposer
  | readonly PropertyComposer[]
  | false
  | null
  | undefined;

/**
 * The member a single entry defines.
 */
export type ComposedEntry<
  Entry extends PropertyComposer,
> = Entry extends PropertyComposer<infer Name, infer Descriptor>
  ? DefinedProperties<Record<Name, Descriptor>, Record<PropertyKey, undefined>>
  : never;

type Skipped = false | null | undefined;

type DefinedMembers<Input> = ComposedProperties<
  Input,
  Input extends readonly PropertyComposer[]
    ? UnionToIntersection<ComposedEntry<Input[number]>>
    : Input extends PropertyComposer
      ? ComposedEntry<Input>
      : {}
>;

/**
 * The members an input defines: optional when the input may be a skipped
 * falsy entry.
 */
export type ComposedMembers<Input extends CompositionInput> = [
  Extract<Input, Skipped>,
] extends [never]
  ? DefinedMembers<Input>
  : [Exclude<Input, Skipped>] extends [never]
    ? {}
    : Partial<DefinedMembers<Exclude<Input, Skipped>>>;

type EntriesMembers<
  Entries extends readonly CompositionInput[],
> = Entries extends readonly [infer Only extends CompositionInput]
  ? ComposedMembers<Only>
  : Entries extends readonly [
        infer Head extends CompositionInput,
        ...infer Tail extends readonly CompositionInput[],
      ]
    ? Simplify<ComposedMembers<Head> & EntriesMembers<Tail>>
    : Entries extends readonly []
      ? {}
      : Partial<UnionToIntersection<ComposedMembers<Entries[number]>>>;

/**
 * `Target` extended with the members each entry defines.
 */
export type Composed<
  Target extends object,
  Entries extends readonly CompositionInput[],
> = keyof Target extends never
  ? Target extends Function
    ? Target & EntriesMembers<Entries>
    : EntriesMembers<Entries>
  : Extended<Target, EntriesMembers<Entries>>;

/**
 * Defines each entry on `target`, in order, and returns `target`. Skips `false`,
 * `null` and `undefined` entries, so `condition && entry` composes conditional
 * members, typed optional.
 *
 * @throws {StateError} When `target` already owns an entry's name, an earlier
 * entry's included.
 * @confined
 */
export function compose<
  Target extends object,
  const Entries extends readonly CompositionInput[],
>(target: Target, ...entries: Entries): Composed<Target, Entries>;
export function compose(
  target: object,
  ...entries: readonly CompositionInput[]
): object {
  for (const input of entries) {
    if (input == null || input === false) {
      continue;
    }

    for (const entry of isArray(input) ? input : [input]) {
      const { name, ...descriptor } = entry;

      if (hasOwn(target, name)) {
        throw new StateError(
          `Existing property ${String(name)} cannot be composed on target.`,
        );
      }

      defineProperty(target, name, descriptor);
    }
  }

  return target;
}
