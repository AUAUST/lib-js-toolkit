import { applyWith } from "#modules/function/utils/applyWith.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

/**
 * Calls `callback` with `thisArg` and the rest `args`, like `applyWith`.
 *
 * @throws {TypeError} when `callback` is not callable.
 * @pure
 * @native equal Function.prototype.call
 */
export function callWith<Target extends Callee>(
  callback: Target,
  thisArg: CallThisParameterType<Target>,
  ...args: CallParameters<Target>
): CallReturnType<Target> {
  return applyWith(callback, thisArg, args);
}
