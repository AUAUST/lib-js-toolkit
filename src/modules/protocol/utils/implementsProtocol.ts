import { isContainer } from "#modules/guard/guards/isContainer.ts";
import type { ProtocolRegistry } from "#modules/protocol/types/ProtocolRegistry.ts";

/** @confined */
export function implementsProtocol<Protocol extends keyof ProtocolRegistry>(
  protocol: Protocol,
  value: unknown,
): value is ProtocolRegistry[Protocol];
export function implementsProtocol(protocol: symbol, value: unknown): boolean;
export function implementsProtocol(protocol: symbol, value: unknown): boolean {
  return isContainer(value) && protocol in value;
}
