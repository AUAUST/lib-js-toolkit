import { isFunction } from "#modules/function/guards/isFunction.ts";
import { callable } from "#modules/protocol/symbols";
import { implementsProtocol } from "#modules/protocol/utils/implementsProtocol.ts";
import type { Callee } from "#types";

/** @pure */
export function isCallable(candidate: unknown): candidate is Callee {
  return isFunction(candidate) || implementsProtocol(callable, candidate);
}
