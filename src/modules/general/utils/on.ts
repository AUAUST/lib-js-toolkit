import { map } from "#modules/array/utils/map.ts";
import { applyWith } from "#modules/function/utils/applyWith.ts";
import { value, type ResolvedValue } from "#modules/general/utils/value.ts";
import type { Callee } from "#types";

/**
 * Calls the callback given last with the other arguments, each resolved first by
 * calling it when it is callable. The receiver is forwarded to every call.
 *
 * @pure
 */
export function on<Return, Arguments extends readonly any[], This = any>(
  this: This,
  ...args: [
    ...Arguments,
    callback: Callee<
      Return,
      NoInfer<
        [
          ...{
            [Index in keyof Arguments]: ResolvedValue<Arguments[Index]>;
          },
        ]
      >,
      This
    >,
  ]
): Return;
export function on(this: any, ...args: any[]): any {
  const callback = args.pop();
  const resolvedArgs = map(args, (arg) => value.call(this, arg));

  return applyWith(callback, this, resolvedArgs);
}
