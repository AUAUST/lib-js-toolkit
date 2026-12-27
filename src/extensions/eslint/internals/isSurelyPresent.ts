import { getPropertyName } from "@eslint-community/eslint-utils";
import type { ParserServicesWithTypeInformation } from "@typescript-eslint/parser";
import type { Rule, SourceCode } from "eslint";

import { readType } from "#extensions/eslint/internals/readType.ts";

type Services = ParserServicesWithTypeInformation;

/**
 * Tells whether `node` reads a member its object's type only indexes, whose type
 * leaves out that it may be missing.
 */
function isUncheckedAccess(
  sourceCode: SourceCode,
  services: Services,
  node: Rule.Node,
): boolean {
  if (
    node.type !== "MemberExpression" ||
    services.program.getCompilerOptions().noUncheckedIndexedAccess === true
  ) {
    return false;
  }

  const name = getPropertyName(node, sourceCode.getScope(node));

  return (
    name == null ||
    readType(services, node.object).getNonNullableType().getProperty(name) ===
      undefined
  );
}

/**
 * Tells whether the type of `node` shows it is never nullish, and neither an
 * assertion, an unchecked index nor the compiler's options may hide that it is.
 */
export function isSurelyPresent(
  sourceCode: SourceCode,
  services: Services,
  node: Rule.Node,
): boolean {
  const checker = services.program.getTypeChecker();

  const isUnstrict = checker.isTypeAssignableTo(
    checker.getUndefinedType(),
    checker.getStringType(),
  );

  const type = readType(services, node);

  return (
    !isUnstrict &&
    type === type.getNonNullableType() &&
    !checker.isTypeAssignableTo(checker.getUndefinedType(), type) &&
    !node.type.startsWith("TS") &&
    !isUncheckedAccess(sourceCode, services, node)
  );
}
