import type { ParserServicesWithTypeInformation } from "@typescript-eslint/parser";
import type { Rule } from "eslint";
import type { Type } from "typescript";

type TypedNode = Parameters<
  ParserServicesWithTypeInformation["getTypeAtLocation"]
>[0];

/**
 * Reads the type of what `node` evaluates to.
 */
export function readType(
  services: ParserServicesWithTypeInformation,
  node: { readonly type: Rule.Node["type"] },
): Type {
  return services.getTypeAtLocation(node as TypedNode);
}
