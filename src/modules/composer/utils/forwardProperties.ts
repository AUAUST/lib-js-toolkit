import { map } from "#modules/array/utils/map.ts";
import { forwardingInput } from "#modules/composer/internals/forwardingInput.ts";
import { keySource } from "#modules/composer/internals/keySource.ts";
import {
  property,
  type PropertyComposer,
} from "#modules/composer/utils/property.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { ownDescriptor } from "#modules/object/utils/ownDescriptor.ts";
import { toObject } from "#modules/object/utils/toObject.ts";
import type { TargetForward } from "#modules/composer/utils/compose.ts";
import type {
  ForwardAs,
  ForwardingInputFor,
  ForwardingMember,
  ForwardingName,
  ForwardingReadonly,
} from "#modules/composer/utils/forwardAs.ts";
import type { PropertyComposers } from "#modules/composer/utils/properties.ts";
import type { Simplify } from "#types";

/**
 * A forwarded `property` defined under `as`, read-only when `readonly`.
 */
export interface PropertyForwardingOptions<
  Property extends PropertyKey = PropertyKey,
  Alias extends PropertyKey = PropertyKey,
  Readonly extends boolean = boolean,
> {
  property: Property;
  as?: Alias;
  readonly?: Readonly;
}

/**
 * A property to forward: its name, `forwardAs(property, alias)` or options.
 */
export type PropertyForwardingInput<Property extends PropertyKey> =
  | Property
  | ForwardAs<Property, PropertyKey>
  | PropertyForwardingOptions<Property>;

type ForwardedPropertyDescriptors<Inputs> = {
  [Name in ForwardingName<Inputs>]: {
    get(): unknown;
    set?(value: unknown): void;
  };
};

type ReadonlyNames<Inputs> = {
  [Name in ForwardingName<Inputs>]: ForwardingReadonly<
    ForwardingInputFor<Inputs, Name>
  > extends true
    ? Name
    : never;
}[ForwardingName<Inputs>];

type SourceProperty<Source, Inputs, Name> = Source[ForwardingMember<
  ForwardingInputFor<Inputs, Name>
> &
  keyof Source];

/**
 * Creates an accessor entry for each input reading and, unless `readonly`,
 * writing the source's property. A key `source` is the target's property, read
 * on every access. Enumerable unless the source's own property is not.
 *
 * @throws {TypeError} At access time, when the source is `null` or `undefined`,
 * or when the source rejects a write.
 * @pure
 */
export function forwardProperties<
  const Source extends object,
  const Inputs extends readonly PropertyForwardingInput<keyof Source>[],
>(
  source: Source,
  ...properties: Inputs
): PropertyComposers<
  ForwardedPropertyDescriptors<Inputs[number]>,
  Simplify<
    {
      -readonly [
        Name in Exclude<
          ForwardingName<Inputs[number]>,
          ReadonlyNames<Inputs[number]>
        >
      ]: SourceProperty<Source, Inputs[number], Name>;
    } & {
      readonly [Name in ReadonlyNames<Inputs[number]>]: SourceProperty<
        Source,
        Inputs[number],
        Name
      >;
    }
  >
>;
export function forwardProperties<
  const SourceKey extends PropertyKey,
  const Inputs extends readonly PropertyForwardingInput<PropertyKey>[],
>(
  source: SourceKey,
  ...properties: Inputs
): PropertyComposers<
  ForwardedPropertyDescriptors<Inputs[number]>,
  {},
  {
    [Name in ForwardingName<Inputs[number]>]: TargetForward<
      SourceKey,
      ForwardingMember<ForwardingInputFor<Inputs[number], Name>>,
      ForwardingReadonly<ForwardingInputFor<Inputs[number], Name>>,
      false
    >;
  }
>;
export function forwardProperties(
  source: object | PropertyKey,
  ...properties: readonly PropertyForwardingInput<PropertyKey>[]
): PropertyComposer[] {
  return map(properties, (input) => {
    const { member, name, readonly } = forwardingInput(input);

    if (isPropertyKey(source)) {
      return property(name, {
        get(this: unknown) {
          const resolved = keySource(this, source, member);

          return Reflect.get(toObject(resolved), member, resolved);
        },
        set: readonly
          ? undefined
          : function set(this: unknown, value: unknown) {
              const resolved = keySource(this, source, member);

              write(toObject(resolved), member, value, resolved);
            },
      });
    }

    return property(name, {
      get() {
        return Reflect.get(source, member);
      },
      set: readonly
        ? undefined
        : function set(value: unknown) {
            write(source, member, value, source);
          },
      enumerable: ownDescriptor(source, member)?.enumerable ?? true,
    });
  });
}

function write(
  object: object,
  member: PropertyKey,
  value: unknown,
  receiver: unknown,
): void {
  if (!Reflect.set(object, member, value, receiver)) {
    throw new TypeError(`Cannot write forwarded ${String(member)}.`);
  }
}
