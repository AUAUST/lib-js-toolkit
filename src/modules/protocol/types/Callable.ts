import type { callable } from "#modules/protocol/symbols";

/**
 * An object toolkit's helpers call through its `callable` method, with itself
 * as receiver by default.
 */
export interface Callable<
  Return = any,
  Arguments extends readonly any[] = any[],
  This = any,
> {
  [callable](this: This, ...args: Arguments): Return;
}
