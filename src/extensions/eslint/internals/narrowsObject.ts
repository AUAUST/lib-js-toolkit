import type { ParserServicesWithTypeInformation } from "@typescript-eslint/parser";
import type { CallLikeExpression } from "typescript";

import type { NodeOf } from "#extensions/eslint/types";

/**
 * Tells whether a method `call` narrows the object it is called on where its
 * result is a condition: by skipping a nullish one, or as a type guard.
 */
export function narrowsObject(
  { esTreeNodeToTSNodeMap, program }: ParserServicesWithTypeInformation,
  call: NodeOf<"CallExpression">,
  isNullable: boolean,
): boolean {
  if (isNullable) {
    return true;
  }

  const checker = program.getTypeChecker();

  const signature = checker.getResolvedSignature(
    esTreeNodeToTSNodeMap.get(call as never) as CallLikeExpression,
  );

  return (
    signature !== undefined &&
    checker.getTypePredicateOfSignature(signature) !== undefined
  );
}
