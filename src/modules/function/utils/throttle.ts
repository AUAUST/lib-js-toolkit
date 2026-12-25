import { compose } from "#modules/composer/utils/compose.ts";
import { methods } from "#modules/composer/utils/methods.ts";
import { toDelay } from "#modules/function/internals/toDelay.ts";
import { toFunction } from "#modules/function/utils/toFunction.ts";
import { max } from "#modules/math/utils/max.ts";
import type { Callee, CallParameters, CallThisParameterType } from "#types";

/**
 * The function `throttle` returns: calling it returns whether the closure ran.
 */
export type Throttled<Closure extends Callee> = ((
  this: CallThisParameterType<Closure>,
  ...args: CallParameters<Closure>
) => boolean) & {
  /**
   * Clears the cooldown and makes any subsequent call happen immediately.
   */
  reset(): void;

  /**
   * Instantly invokes the function, ignoring any cooldown. It doesn't set or
   * affect the cooldown of other calls.
   */
  immediate(
    this: CallThisParameterType<Closure>,
    ...args: CallParameters<Closure>
  ): void;

  /**
   * Returns the amount of milliseconds remaining until the function can
   * be called again.
   */
  remaining(): number;
};

/**
 * Returns the throttled function. Calling the returned function returns `true`
 * if the call actually happened, `false` if it was throttled.
 *
 * @effectful
 * @root
 */
export function throttle<Closure extends Callee>(
  closure: Closure,
  delay: number,
): Throttled<Closure> {
  const interval = toDelay(delay);

  const resolved = toFunction(closure);

  let throttledUntil = 0;

  function reset(): void {
    throttledUntil = 0;
  }

  function throttled(
    this: CallThisParameterType<Closure>,
    ...args: CallParameters<Closure>
  ): boolean {
    const now = Date.now();

    if (now >= throttledUntil) {
      Reflect.apply(resolved, this, args);

      throttledUntil = now + interval;

      return true;
    }

    return false;
  }

  function immediate(
    this: CallThisParameterType<Closure>,
    ...args: CallParameters<Closure>
  ): void {
    Reflect.apply(resolved, this, args);
  }

  function remaining(): number {
    const now = Date.now();

    return max(throttledUntil - now, 0);
  }

  return compose(
    throttled,
    methods({
      reset,
      immediate,
      remaining,
    }),
  );
}
