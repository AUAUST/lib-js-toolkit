import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import type { PropertyForwardingOptions } from "#modules/composer/utils/forwardProperties.ts";

interface ForwardingInput {
  member: PropertyKey;
  name: PropertyKey;
  readonly: boolean;
}

export function forwardingInput(
  input: PropertyKey | PropertyForwardingOptions,
): ForwardingInput {
  if (isPropertyKey(input)) {
    return {
      member: input,
      name: input,
      readonly: false,
    };
  }

  return {
    member: input.property,
    name: input.as ?? input.property,
    readonly: input.readonly ?? false,
  };
}
