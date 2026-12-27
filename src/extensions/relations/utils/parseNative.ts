import type { ParsedNative } from "#extensions/relations/types";

const nativePattern = /^(?<path>[^(]+)(?<call>\(.*\))?$/u;

/**
 * Parses the native a `@native` tag names, as `Array.prototype.at(-1)`.
 *
 * @pure
 */
export function parseNative(native: string): ParsedNative {
  const { path = native, call } = nativePattern.exec(native)?.groups ?? {};
  const [global = path, ...members] = path.split(".");

  return {
    global,
    members,
    isMethod: members.length === 2 && members[0] === "prototype",
    hasArguments: call !== undefined,
  };
}
