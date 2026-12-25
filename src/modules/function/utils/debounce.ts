import { compose } from "#modules/composer/utils/compose.ts";
import { methods } from "#modules/composer/utils/methods.ts";
import { toTimerDelay } from "#modules/function/internals/toTimerDelay.ts";
import { toFunction } from "#modules/function/utils/toFunction.ts";
import type { Callee, CallParameters, CallThisParameterType } from "#types";

/**
 * The function `debounce` returns: calling it schedules the closure and returns
 * whether that replaced a pending execution.
 */
export type Debounced<Closure extends Callee> = ((
  this: CallThisParameterType<Closure>,
  ...args: CallParameters<Closure>
) => boolean) & {
  /**
   * Cancels any pending execution of the debounced function. Returns `true` if
   * a pending execution was canceled.
   */
  cancel(): boolean;

  /**
   * Instantly invokes a pending call if there is one, otherwise does nothing.
   * Returns `true` if a pending call was invoked.
   */
  flush(): boolean;

  /**
   * Instantly invokes the function, ignoring any pending delay. It ignores any
   * pending delay. Consider using it along `cancel()` or using `flush()` instead
   * to avoid duplicate executions.
   */
  immediate(
    this: CallThisParameterType<Closure>,
    ...args: CallParameters<Closure>
  ): void;
};

/**
 * Returns the debounced function. Calling the returned function delays the
 * execution of the closure until after the specified delay has passed only if it
 * has not been called again during that delay. It returns a `boolean` indicating
 * whether the call replaced a pending execution.
 *
 * @throws {TypeError} when the delay is not a number
 * @throws {RangeError} when the delay is negative or exceeds 2^31 - 1,
 * `Infinity` included
 * @effectful
 * @root
 */
export function debounce<Closure extends Callee>(
  closure: Closure,
  delay: number,
): Debounced<Closure> {
  const wait = toTimerDelay(delay);
  const resolved = toFunction(closure);

  let pendingCall:
    | {
        thisArg: CallThisParameterType<Closure>;
        args: CallParameters<Closure>;
        timeoutId: ReturnType<typeof setTimeout>;
      }
    | undefined;

  function debounced(
    this: CallThisParameterType<Closure>,
    ...args: CallParameters<Closure>
  ): boolean {
    const pending = cancel();

    pendingCall = {
      thisArg: this,
      args,
      timeoutId: setTimeout(flush, wait),
    };

    return pending;
  }

  function cancel() {
    if (!pendingCall) {
      return false;
    }

    clearTimeout(pendingCall.timeoutId);
    pendingCall = undefined;

    return true;
  }

  function flush() {
    if (!pendingCall) {
      return false;
    }

    const { thisArg, args } = pendingCall;

    cancel();
    Reflect.apply(resolved, thisArg, args);

    return true;
  }

  function immediate(
    this: CallThisParameterType<Closure>,
    ...args: CallParameters<Closure>
  ): void {
    Reflect.apply(resolved, this, args);
  }

  return compose(
    debounced,
    methods({
      cancel,
      flush,
      immediate,
    }),
  );
}
