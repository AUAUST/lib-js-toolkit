import type { PropertyDescriptor } from "#types/PropertyDescriptor.ts";

/**
 * The value of the property a descriptor defines: its getter's return, its
 * `value` or its setter's parameter, else `Fallback`.
 */
export type DescriptorValue<
  Descriptor extends PropertyDescriptor,
  Fallback = any,
> = Descriptor extends { get(...args: any[]): infer Value }
  ? Value
  : Descriptor extends { value: infer Value }
    ? Value
    : Descriptor extends { set(value: infer Value): void }
      ? Value
      : Fallback;
