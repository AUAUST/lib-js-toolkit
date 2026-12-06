import { map } from "#modules/array/utils/map.ts";
import { forwardingInput } from "#modules/composer/internals/forwardingInput.ts";
import { keySource } from "#modules/composer/internals/keySource.ts";
import { method } from "#modules/composer/utils/method.ts";
import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { toObject } from "#modules/object/utils/toObject.ts";
import type { TargetForward } from "#modules/composer/utils/compose.ts";
import type {
  ForwardAs,
  ForwardingInputFor,
  ForwardingMember,
  ForwardingName,
} from "#modules/composer/utils/forwardAs.ts";
import type { PropertyComposers } from "#modules/composer/utils/properties.ts";
import type { PropertyComposer } from "#modules/composer/utils/property.ts";
import type { MethodName, UnknownFn } from "#types";

/**
 * A method to forward: its name, or `forwardAs(method, alias)`.
 */
export type MethodForwardingInput<Method extends PropertyKey> =
  | Method
  | ForwardAs<Method, PropertyKey>;

type ForwardedMethodDescriptors<Inputs> = {
  [Name in ForwardingName<Inputs>]: {
    value: UnknownFn;
    writable: true;
    enumerable: false;
  };
};

/**
 * Creates a `method` entry for each input calling the source's method on the
 * source. A key `source` is the target's property, read from `this` on every call.
 *
 * @throws {TypeError} At call time, when the source is `null` or `undefined` or
 * its member is not callable.
 * @pure
 */
export function forwardMethods<
  const Source extends object,
  const Inputs extends readonly MethodForwardingInput<MethodName<Source>>[],
>(
  source: Source,
  ...methods: Inputs
): PropertyComposers<
  ForwardedMethodDescriptors<Inputs[number]>,
  {
    -readonly [Name in ForwardingName<Inputs[number]>]: Source[ForwardingMember<
      ForwardingInputFor<Inputs[number], Name>
    > &
      keyof Source];
  }
>;
export function forwardMethods<
  const SourceKey extends PropertyKey,
  const Inputs extends readonly MethodForwardingInput<PropertyKey>[],
>(
  source: SourceKey,
  ...methods: Inputs
): PropertyComposers<
  ForwardedMethodDescriptors<Inputs[number]>,
  {},
  {
    [Name in ForwardingName<Inputs[number]>]: TargetForward<
      SourceKey,
      ForwardingMember<ForwardingInputFor<Inputs[number], Name>>,
      false,
      true
    >;
  }
>;
export function forwardMethods(
  source: object | PropertyKey,
  ...methods: readonly MethodForwardingInput<PropertyKey>[]
): PropertyComposer[] {
  return map(methods, (input) => {
    const { member, name } = forwardingInput(input);

    return method(
      name,
      isPropertyKey(source)
        ? function forwarded(this: unknown, ...args: unknown[]) {
            return invoke(keySource(this, source, member), member, args);
          }
        : function forwarded(...args: unknown[]) {
            return invoke(source, member, args);
          },
    );
  });
}

function invoke(source: {}, member: PropertyKey, args: unknown[]): unknown {
  const callee: unknown = Reflect.get(toObject(source), member, source);

  if (!isFunction(callee)) {
    throw new TypeError(`Forwarded ${String(member)} is not callable.`);
  }

  return Reflect.apply(callee, source, args);
}
