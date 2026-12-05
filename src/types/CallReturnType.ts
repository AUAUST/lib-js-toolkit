import type { Callee } from "#types/Callee.ts";
import type { CallSignature } from "#types/CallSignature.ts";

export type CallReturnType<Target extends Callee> = ReturnType<
  CallSignature<Target>
>;
