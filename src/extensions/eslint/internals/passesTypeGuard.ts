import type { ParserServicesWithTypeInformation } from "@typescript-eslint/parser";

import { readType } from "#extensions/eslint/internals/readType.ts";
import type { NodeOf } from "#extensions/eslint/types";

/**
 * Tells whether a function `call` takes is a type guard, declared or inferred,
 * from which a helper may type its result otherwise than the native.
 */
export function passesTypeGuard(
  services: ParserServicesWithTypeInformation,
  call: NodeOf<"CallExpression">,
): boolean {
  const checker = services.program.getTypeChecker();

  return call.arguments.some((node) => {
    return readType(services, node)
      .getCallSignatures()
      .some((signature) => {
        return checker.getTypePredicateOfSignature(signature) !== undefined;
      });
  });
}
