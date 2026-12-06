import { toFunction } from "#modules/function/utils/toFunction.ts";
import { assign } from "#modules/object/utils/assign.ts";
import { defineGetters } from "#modules/object/utils/defineGetters.ts";
import type { Callee, CallReturnType, CallThisParameterType } from "#types";

export type OnceFn<Return> = (() => Return) & {
  /**
   * Clears the cached return value of the function and make the next call
   * trigger the function again.
   */
  reset(): void;
} & (
    | {
        /**
         * Allows to access the return value of the function without calling it
         * if it wasn't called yet.
         */
        readonly value: Return;
        /**
         * Returns true if the function was already called.
         */
        readonly called: true;
      }
    | {
        readonly value: Return | undefined;
        readonly called: false;
      }
  );

/**
 * Wraps `closure` so it runs on the first call only; later calls return the
 * first call's result.
 *
 * @confined
 * @root
 */
export function once<Closure extends Callee<any, readonly []>>(
  this: CallThisParameterType<Closure>,
  closure: Closure,
): OnceFn<CallReturnType<Closure>> {
  type Return = CallReturnType<Closure>;

  let value: Return | undefined;
  let called = false;

  const resolved = toFunction(closure, this);

  function accessor() {
    if (called) {
      return value;
    }

    value = resolved();

    called = true;

    return value;
  }

  function reset(): void {
    called = false;
    value = undefined;
  }

  defineGetters(accessor, {
    value: () => value,
    called: () => called,
  });

  return assign(accessor, {
    reset,
  }) as OnceFn<Return>;
}
