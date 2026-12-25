import { isFunction } from "#modules/function/guards/isFunction.ts";
import { toFunction } from "#modules/function/utils/toFunction.ts";
import type { Callee, CallSignature } from "#types";

/**
 * The options of `deprecate`, shaping its warning.
 */
export interface DeprecateOptions {
  /**
   * Appended to the warning, typically suggesting the replacement.
   */
  message?: string;
  /**
   * The name the warning gives the deprecated function, defaulting to its `name`,
   * or to "This function" for a callable or an anonymous function; keeps the
   * warning readable on minified code.
   */
  name?: string;
}

/**
 * Wraps `closure` as `function deprecated`, which warns through `console.warn`
 * on its first call only, then forwards `this`, arguments and the result. A
 * callable `closure` is resolved once, here.
 *
 * @pure
 */
export function deprecate<Closure extends Callee>(
  closure: Closure,
  options: DeprecateOptions = {},
): CallSignature<Closure> {
  const resolved = toFunction(closure);
  const ownName = isFunction(closure) ? closure.name : "";
  const name = options.name ?? (ownName || "This function");

  const message = options.message === undefined
    ? `${name} is deprecated.`
    : `${name} is deprecated. ${options.message}`;

  // @debt A const holder in place of `let` only because engrenage charges reading an enclosing `let` as `observing`; the state is the same.
  const state = { warned: false };

  /** @confined */
  function deprecated(this: unknown, ...args: unknown[]): unknown {
    if (!state.warned) {
      state.warned = true;
      console.warn(message);
    }

    return Reflect.apply(resolved, this, args);
  }

  return deprecated as CallSignature<Closure>;
}
