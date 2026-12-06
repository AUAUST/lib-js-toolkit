/**
 * A forwarded `property` defined under the `as` name.
 */
export interface ForwardAs<
  Property extends PropertyKey,
  Alias extends PropertyKey,
> {
  property: Property;
  as: Alias;
}

/**
 * The name a forwarding input defines: its alias, else its member.
 */
export type ForwardingName<Input> = Input extends PropertyKey
  ? Input
  : Input extends { as: infer Alias extends PropertyKey }
    ? Alias
    : Input extends { property: infer Property extends PropertyKey }
      ? Property
      : never;

/**
 * The source member a forwarding input reads.
 */
export type ForwardingMember<Input> = Input extends PropertyKey
  ? Input
  : Input extends { property: infer Property extends PropertyKey }
    ? Property
    : never;

/**
 * Whether a forwarding input forbids writes.
 */
export type ForwardingReadonly<Input> = Input extends { readonly: true }
  ? true
  : false;

/**
 * The inputs among `Inputs` that define `Name`.
 */
export type ForwardingInputFor<Inputs, Name> = Inputs extends unknown
  ? Name extends ForwardingName<Inputs>
    ? Inputs
    : never
  : never;

/**
 * Renames a forwarded member: `forwardMethods` and `forwardProperties` define
 * `property` of their source under `as`.
 *
 * @pure
 */
export function forwardAs<
  const Property extends PropertyKey,
  const Alias extends PropertyKey,
>(property: Property, as: Alias): ForwardAs<Property, Alias> {
  return {
    property,
    as,
  };
}
