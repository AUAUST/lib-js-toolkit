import type { Callee } from "#types/Callee.ts";
import type { CallSignature } from "#types/CallSignature.ts";

/**
 * The return type of a function or `Callable`.
 */
export type CallReturnType<Target extends Callee> = ReturnType<
  CallSignature<Target>
>;
