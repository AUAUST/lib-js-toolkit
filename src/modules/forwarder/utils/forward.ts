import { StateError } from "#errors/StateError.ts";
import { flat } from "#modules/array/utils/flat.ts";
import { forwardAs } from "#modules/forwarder/utils/forwardAs.ts";
import {
  methodForwarder,
  type AnyMethodForwarder,
  type ForwardedMethod,
} from "#modules/forwarder/utils/methodForwarder.ts";
import { methodForwarders } from "#modules/forwarder/utils/methodForwarders.ts";
import {
  propertyForwarder,
  type AnyPropertyForwarder,
  type ForwardedProperty,
} from "#modules/forwarder/utils/propertyForwarder.ts";
import { propertyForwarders } from "#modules/forwarder/utils/propertyForwarders.ts";
import { defineProperties } from "#modules/object/utils/defineProperties.ts";
import { finalize } from "#modules/object/utils/finalize.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import type {
  FlatEntries,
  IsNever,
  MaybeArray,
  PropertyDescriptor,
  Simplify,
  UnionToIntersection,
} from "#types";

export type Forwarded<
  Target extends object,
  Forwards extends (AnyMethodForwarder | AnyPropertyForwarder)[],
> = Simplify<
  Target & UnionToIntersection<ForwardedEntry<Target, Forwards[number]>>
>;

export type ForwardedEntry<
  Target extends object,
  Forward extends AnyMethodForwarder | AnyPropertyForwarder,
> = Forward extends infer Entry
  ? Entry extends AnyMethodForwarder
    ? ForwardedMethod<Entry, Target>
    : Entry extends AnyPropertyForwarder
      ? ForwardedProperty<Entry, Target>
      : never
  : never;

/**
 * Maps a forwarder to `never` when `ForwardedEntry` rejects it on `Target`: a
 * key-source forwarder whose key is not a key of `Target`, or whose member is
 * not a member (a method name for a method) of `Target[SourceKey]` once `null`
 * and `undefined` are removed.
 */
export type CheckedForward<
  Target extends object,
  Forward,
> = Forward extends readonly unknown[]
  ? { [Index in keyof Forward]: CheckedForward<Target, Forward[Index]> }
  : Forward extends AnyMethodForwarder | AnyPropertyForwarder
    ? IsNever<ForwardedEntry<Target, Forward>, never, Forward>
    : Forward;

function doForward<
  Target extends object,
  Forwards extends MaybeArray<AnyMethodForwarder | AnyPropertyForwarder>[],
>(
  target: Target,
  ...forwards: Forwards & CheckedForward<Target, Forwards>
): Forwarded<Target, FlatEntries<Forwards>>;
function doForward(
  target: object,
  ...forwards: MaybeArray<AnyMethodForwarder | AnyPropertyForwarder>[]
) {
  const descriptors: Record<PropertyKey, PropertyDescriptor> = {};

  for (const forward of flat(forwards)) {
    const { name } = forward;

    if (hasOwn(target, name)) {
      throw new StateError(
        `Existing property ${String(name)} cannot be forwarded on target.`,
      );
    }

    descriptors[name] = forward;
  }

  defineProperties(target, descriptors);

  return target;
}

// @debt The module-level `finalize(...)` call carries no `/* @__PURE__ */` annotation, unlike `createWhen` and `uint32Source` sites, so bundlers keep it in shared chunks when the export is unused.
/**
 * Defines each forwarder on `target` and returns it. A forwarder built from a
 * property key resolves its source from that property of `target` on every call
 * or access; its key and member must exist on `target`'s type.
 *
 * @throws {StateError} When `target` already owns a forwarded name.
 * @confined
 */
export const forward = finalize(doForward, {
  properties: propertyForwarders,
  property: propertyForwarder,
  methods: methodForwarders,
  method: methodForwarder,
  as: forwardAs,
});
