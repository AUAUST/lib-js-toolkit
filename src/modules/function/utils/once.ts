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

// @debt `confined` only because engrenage charges a `confined` callee writing a value this helper created; decision 3 of #337 makes it `pure`.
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

  // @debt A const holder in place of `let` only because engrenage charges reading an enclosing `let` as `observing`; the state is the same.
  const state: { value: Return | undefined; called: boolean } = {
    value: undefined,
    called: false,
  };

  const resolved = toFunction(closure, this);

  /** @confined */
  function accessor() {
    if (state.called) {
      return state.value;
    }

    state.value = resolved();

    state.called = true;

    return state.value;
  }

  /** @confined */
  function reset(): void {
    state.called = false;
    state.value = undefined;
  }

  /** @confined */
  function getValue() {
    return state.value;
  }

  /** @confined */
  function getCalled() {
    return state.called;
  }

  defineGetters(accessor, {
    value: getValue,
    called: getCalled,
  });

  return assign(accessor, {
    reset,
  }) as OnceFn<Return>;
}
