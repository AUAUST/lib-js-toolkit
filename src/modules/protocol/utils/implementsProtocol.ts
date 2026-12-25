import { isContainer } from "#modules/guard/guards/isContainer.ts";
import type { ProtocolRegistry } from "#modules/protocol/types";

/**
 * Checks that an object or function holds the protocol's symbol, own or inherited,
 * whatever its value; primitives fail.
 *
 * @pure
 */
export function implementsProtocol<Protocol extends keyof ProtocolRegistry>(
  protocol: Protocol,
  value: unknown,
): value is ProtocolRegistry[Protocol];
export function implementsProtocol(protocol: symbol, value: unknown): boolean;
export function implementsProtocol(protocol: symbol, value: unknown): boolean {
  return isContainer(value) && protocol in value;
}
