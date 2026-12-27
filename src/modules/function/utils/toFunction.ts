import { callableMethod } from "#modules/internal/utils/callableMethod.ts";
import { resolveCallable } from "#modules/internal/utils/resolveCallable.ts";
import { toStringOrTag } from "#modules/string/utils/toStringOrTag.ts";
import type { Callable } from "#modules/protocol/types";
import type { Callee, CallSignature, CallThisParameterType } from "#types";

/**
 * Resolves a callable to a function, bound to `thisArg` when given. A function
 * comes back as is without one; a `Callable` then receives itself when called
 * without a receiver.
 *
 * @throws {TypeError} when `value` is not callable.
 * @pure
 */
export function toFunction<Target extends Callable>(
  value: Target,
  thisArg?: CallThisParameterType<Target>,
): OmitThisParameter<CallSignature<Target>>;
export function toFunction<Target extends Callee>(
  value: Target,
  thisArg: CallThisParameterType<Target>,
): OmitThisParameter<CallSignature<Target>>;
export function toFunction<Target extends Callee>(
  value: Target,
): CallSignature<Target>;
export function toFunction(
  value: Callee,
  thisArg?: any,
): (...args: any[]) => any {
  const resolved = resolveCallable(value);

  if (resolved === undefined) {
    throw new TypeError(`${toStringOrTag(value)} is not callable`);
  }

  return thisArg === undefined
    ? resolved
    : (callableMethod(value) ?? resolved).bind(thisArg);
}
