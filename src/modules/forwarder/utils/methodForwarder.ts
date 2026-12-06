import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { ownDescriptor } from "#modules/object/utils/ownDescriptor.ts";
import { toObject } from "#modules/object/utils/toObject.ts";
import type { ForwardAs } from "#modules/forwarder/utils/forwardAs.ts";
import type { MethodName } from "#types";

export type MethodForwardingInput<
  Method extends PropertyKey,
  Alias extends PropertyKey = never,
> =
  | Method
  | MethodForwardingOptions<Method, Alias>
  | ForwardAs<Method, PropertyKey>;

export type AnyMethodForwarder =
  | MethodForwarder<any, any, PropertyKey>
  | KeyMethodForwarder<PropertyKey, PropertyKey, PropertyKey>;

export interface MethodForwarder<
  Source extends object = any,
  Method extends MethodName<Source> = MethodName<Source>,
  Name extends PropertyKey = Method,
> {
  kind: "method";
  name: Name;
  get(): Source[Method];
  configurable?: boolean;
  enumerable?: boolean;
}

/**
 * A method forwarder whose source is the `sourceKey` property of the object it
 * is defined on, resolved on every call.
 */
export interface KeyMethodForwarder<
  SourceKey extends PropertyKey = PropertyKey,
  Method extends PropertyKey = PropertyKey,
  Name extends PropertyKey = Method,
> {
  kind: "method";
  name: Name;
  sourceKey: SourceKey;
  method: Method;
  get(this: object): (...args: any[]) => unknown;
  configurable?: boolean;
  enumerable?: boolean;
}

export interface MethodForwardingOptions<
  Method extends PropertyKey = PropertyKey,
  Alias extends PropertyKey = never,
> {
  method: Method;
  as?: Alias;
  configurable?: boolean;
  enumerable?: boolean;
}

export type ForwardedMethod<
  Forward extends AnyMethodForwarder,
  Target extends object = object,
> = Forward extends KeyMethodForwarder<
  infer SourceKey,
  infer Method,
  infer Name
>
  ? SourceKey extends keyof Target
    ? Method extends MethodName<NonNullable<Target[SourceKey]>>
      ? { [K in Name]: NonNullable<Target[SourceKey]>[Method] }
      : never
    : never
  : Forward extends MethodForwarder<infer Source, infer Method, infer Name>
    ? { [K in Name]: Source[Method] }
    : never;

/**
 * Creates a descriptor forwarding a method of `source` under `name`, `as` or the
 * method's own name. A property key `source` names a property of the object the
 * forwarder is defined on: it is read on every call, so replacing it swaps the
 * source. The method runs with the source as `this`, unless called on another
 * object than the one it is defined on.
 *
 * Defaults `configurable` and `enumerable` to those of an object source's own
 * member, otherwise to `true` and `false`.
 *
 * @throws {TypeError} When a key source resolves to `null` or `undefined`
 * at call time.
 * @pure
 */
export function methodForwarder<
  const Source extends object,
  const Method extends MethodName<Source>,
  const Alias extends PropertyKey = never,
>(
  source: Source,
  method: Method | MethodForwardingOptions<Method, Alias>,
): MethodForwarder<Source, Method, [Alias] extends [never] ? Method : Alias>;
export function methodForwarder<
  const Source extends object,
  const Method extends MethodName<Source>,
  const Alias extends PropertyKey,
>(
  source: Source,
  method: ForwardAs<Method, Alias>,
  options?: Omit<MethodForwardingOptions<Method>, "method" | "as">,
): MethodForwarder<Source, Method, Alias>;
export function methodForwarder<
  const Source extends object,
  const Method extends MethodName<Source>,
  const Alias extends PropertyKey = never,
>(
  source: Source,
  method: Method,
  options?: Omit<MethodForwardingOptions<Method, Alias>, "method">,
): MethodForwarder<Source, Method, [Alias] extends [never] ? Method : Alias>;
export function methodForwarder<
  const SourceKey extends PropertyKey,
  const Method extends PropertyKey,
  const Alias extends PropertyKey = never,
>(
  source: SourceKey,
  method: Method | MethodForwardingOptions<Method, Alias>,
): KeyMethodForwarder<
  SourceKey,
  Method,
  [Alias] extends [never] ? Method : Alias
>;
export function methodForwarder<
  const SourceKey extends PropertyKey,
  const Method extends PropertyKey,
  const Alias extends PropertyKey,
>(
  source: SourceKey,
  method: ForwardAs<Method, Alias>,
  options?: Omit<MethodForwardingOptions<Method>, "method" | "as">,
): KeyMethodForwarder<SourceKey, Method, Alias>;
export function methodForwarder<
  const SourceKey extends PropertyKey,
  const Method extends PropertyKey,
  const Alias extends PropertyKey = never,
>(
  source: SourceKey,
  method: Method,
  options?: Omit<MethodForwardingOptions<Method, Alias>, "method">,
): KeyMethodForwarder<
  SourceKey,
  Method,
  [Alias] extends [never] ? Method : Alias
>;
// @debt The implementation signature types the source `any`, because no overload accepts an `object | PropertyKey` source; an internal factory taking that union, which the overloads and the plural forms would share, would remove it.
export function methodForwarder(
  source: any,
  method: MethodForwardingInput<PropertyKey>,
  options?: Record<PropertyKey, any>,
): AnyMethodForwarder {
  let targetMethod: PropertyKey;

  if (!isPropertyKey(method)) {
    const input = method as Record<PropertyKey, any>;

    method = input.method ?? input.property;
    targetMethod = input.as ?? method;

    options = {
      ...input,
      ...options,
    };
  } else {
    targetMethod = options?.as ?? method;
  }

  const sourceMethod = method as PropertyKey;

  if (isPropertyKey(source)) {
    return keyMethodForwarder(source, sourceMethod, targetMethod, options);
  }

  const descriptor = ownDescriptor(source, sourceMethod);

  const {
    configurable = descriptor?.configurable ?? true,
    enumerable = descriptor?.enumerable ?? false,
  } = options ?? {};

  return {
    kind: "method",
    name: targetMethod,
    configurable,
    enumerable,
    get: methodGetter(() => source, sourceMethod),
  };
}

function keyMethodForwarder(
  sourceKey: PropertyKey,
  method: PropertyKey,
  name: PropertyKey,
  options?: Record<PropertyKey, any>,
): KeyMethodForwarder {
  const { configurable = true, enumerable = false } = options ?? {};

  return {
    kind: "method",
    name,
    sourceKey,
    method,
    configurable,
    enumerable,
    get: methodGetter((receiver) => Reflect.get(receiver, sourceKey), method),
  };
}

function methodGetter(
  resolve: (receiver: object) => unknown,
  method: PropertyKey,
) {
  const forwarders = new WeakMap<object, (...args: unknown[]) => unknown>();

  function createForwarder(receiver: object) {
    return function forwarder(this: unknown, ...args: unknown[]) {
      const resolved = resolve(receiver);

      if (resolved == null) {
        throw new TypeError(
          `Cannot forward ${String(method)} from a nullish source.`,
        );
      }

      const callee: unknown = Reflect.get(toObject(resolved), method, resolved);

      if (!isFunction(callee)) {
        throw new TypeError(`Forwarded ${String(method)} is not callable.`);
      }

      return Reflect.apply(
        callee,
        this == null || this === receiver ? resolved : this,
        args,
      );
    };
  }

  return function get(this: object) {
    let forwarder = forwarders.get(this);

    if (!forwarder) {
      forwarder = createForwarder(this);
      forwarders.set(this, forwarder);
    }

    return forwarder;
  };
}
