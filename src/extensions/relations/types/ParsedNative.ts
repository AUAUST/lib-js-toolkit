/**
 * What the native of a `@native` tag states: a path from a global, that of a
 * method when only an instance reaches it, and whether arguments follow it.
 */
export interface ParsedNative {
  readonly global: string;
  readonly members: readonly string[];
  readonly isMethod: boolean;
  readonly hasArguments: boolean;
}
