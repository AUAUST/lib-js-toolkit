import type { InspectContext } from "#modules/string/internals/InspectContext.ts";

/**
 * Renders the value of an own property for `inspect`, an accessor by its kind
 * without calling it.
 *
 * @confined
 */
export function inspectProperty(
  target: object,
  key: PropertyKey,
  level: number,
  context: InspectContext,
): string {
  try {
    const descriptor = Reflect.getOwnPropertyDescriptor(target, key);

    if (!descriptor) {
      return "<empty>";
    }

    if (descriptor.get && descriptor.set) {
      return "[Getter/Setter]";
    }

    if (descriptor.get) {
      return "[Getter]";
    }

    return descriptor.set
      ? "[Setter]"
      : context.render(descriptor.value, level + 1);
  } catch {
    return "[Uninspectable]";
  }
}
