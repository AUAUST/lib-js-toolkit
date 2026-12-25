import { StateError } from "#errors/StateError.ts";
import { isArray } from "#modules/array/guards/isArray.ts";
import { defineProperty } from "#modules/object/utils/defineProperty.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import type {
  ComposedForwarded,
  ComposedProperties,
} from "#modules/composer/utils/properties.ts";
import type { PropertyComposer } from "#modules/composer/utils/property.ts";
import type {
  DefinedProperties,
  Extended,
  MethodName,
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

/**
 * A member forwarded from the `sourceKey` property of the target it is composed
 * on, typed once that target is known.
 */
export interface TargetForward<
  SourceKey extends PropertyKey = PropertyKey,
  Member extends PropertyKey = PropertyKey,
  Readonly extends boolean = boolean,
  Method extends boolean = boolean,
> {
  sourceKey: SourceKey;
  member: Member;
  readonly: Readonly;
  method: Method;
}

type ForwardedMember<Target, Forward> = Forward extends TargetForward<
  infer SourceKey,
  infer Member,
  boolean,
  infer Method
>
  ? SourceKey extends keyof Target
    ? Method extends true
      ? Member extends MethodName<NonNullable<Target[SourceKey]>>
        ? NonNullable<Target[SourceKey]>[Member]
        : never
      : Member extends keyof NonNullable<Target[SourceKey]>
        ? NonNullable<Target[SourceKey]>[Member]
        : never
    : never
  : never;

type TargetForwarded<Target, Forwards> = Simplify<
  {
    -readonly [
      Name in keyof Forwards as Forwards[Name] extends { readonly: true }
        ? never
        : Name
    ]: ForwardedMember<Target, Forwards[Name]>;
  } & {
    readonly [
      Name in keyof Forwards as Forwards[Name] extends { readonly: true }
        ? Name
        : never
    ]: ForwardedMember<Target, Forwards[Name]>;
  }
>;

type UnresolvedForwards<Target, Forwards> = {
  [Name in keyof Forwards]: [ForwardedMember<Target, Forwards[Name]>] extends [
    never,
  ]
    ? Name
    : never;
}[keyof Forwards];

/**
 * Maps each entry forwarding from a key `Target` lacks, or a member its source
 * lacks, to `never`.
 */
export type CheckedEntries<
  Target,
  Entries extends readonly CompositionInput[],
> = {
  [Index in keyof Entries]: [
    ComposedForwarded<Exclude<Entries[Index], Skipped>>,
  ] extends [never]
    ? Entries[Index]
    : [
          UnresolvedForwards<
            Target,
            ComposedForwarded<Exclude<Entries[Index], Skipped>>
          >,
        ] extends [never]
      ? Entries[Index]
      : never;
};

type DefinedMembers<Target, Input> = [ComposedForwarded<Input>] extends [never]
  ? ComposedProperties<
      Input,
      Input extends readonly PropertyComposer[]
        ? UnionToIntersection<ComposedEntry<Input[number]>>
        : Input extends PropertyComposer
          ? ComposedEntry<Input>
          : {}
    >
  : TargetForwarded<Target, ComposedForwarded<Input>>;

/**
 * The members an input defines on `Target`: optional when the input may be
 * a skipped falsy entry.
 */
export type ComposedMembers<Target, Input extends CompositionInput> = [
  Extract<Input, Skipped>,
] extends [never]
  ? DefinedMembers<Target, Input>
  : [Exclude<Input, Skipped>] extends [never]
    ? {}
    : Partial<DefinedMembers<Target, Exclude<Input, Skipped>>>;

type EntriesMembers<
  Target,
  Entries extends readonly CompositionInput[],
> = Entries extends readonly [infer Only extends CompositionInput]
  ? ComposedMembers<Target, Only>
  : Entries extends readonly [
        infer Head extends CompositionInput,
        ...infer Tail extends readonly CompositionInput[],
      ]
    ? Simplify<ComposedMembers<Target, Head> & EntriesMembers<Target, Tail>>
    : Entries extends readonly []
      ? {}
      : Partial<UnionToIntersection<ComposedMembers<Target, Entries[number]>>>;

/**
 * `Target` extended with the members each entry defines.
 */
export type Composed<
  Target extends object,
  Entries extends readonly CompositionInput[],
> = keyof Target extends never
  ? Target extends Function
    ? Target & EntriesMembers<Target, Entries>
    : EntriesMembers<Target, Entries>
  : Extended<Target, EntriesMembers<Target, Entries>>;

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
>(
  target: Target,
  ...entries: Entries & CheckedEntries<Target, Entries>
): Composed<Target, Entries>;
export function compose(
  target: object,
  ...entries: readonly CompositionInput[]
): object {
  for (const input of entries) {
    if (input == null || input === false) {
      continue;
    }

    if (isArray(input)) {
      for (const entry of input) {
        defineEntry(target, entry);
      }
    } else {
      defineEntry(target, input);
    }
  }

  return target;
}

/** @confined */
function defineEntry(target: object, entry: PropertyComposer): void {
  if (hasOwn(target, entry.name)) {
    throw new StateError(
      `Existing property ${String(entry.name)} cannot be composed on target.`,
    );
  }

  defineProperty(target, entry.name, entry);
}
