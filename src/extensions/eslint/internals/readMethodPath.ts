import { getPropertyName } from "@eslint-community/eslint-utils";
import type { ParserServicesWithTypeInformation } from "@typescript-eslint/parser";
import type { SourceCode } from "eslint";
import type { Declaration, Symbol as TypeSymbol } from "typescript";

import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";
import { isString } from "#modules/string/guards/isString.ts";
import type { NodeOf } from "#extensions/eslint/types";

type Services = ParserServicesWithTypeInformation;

type TypeNode = Parameters<Services["getTypeAtLocation"]>[0];

const globals = {
  CallableFunction: "Function",
  IteratorObject: "Iterator",
  NewableFunction: "Function",
  ReadonlyArray: "Array",
};

/**
 * Reads the global whose interface holds a member, `undefined` for what
 * no interface holds.
 */
function readGlobal({ parent }: Declaration): string | undefined {
  if (!("members" in parent) || !("name" in parent)) {
    return;
  }

  const { text } = parent.name as { text?: unknown };

  return isString(text) ? (getOwn(globals, text) ?? text) : undefined;
}

/**
 * Reads the global a member is native to, `undefined` when it may come
 * from anything else.
 */
function readNativeGlobal(
  { program }: Services,
  symbol: TypeSymbol | undefined,
): string | undefined {
  const declarations = symbol?.declarations ?? [];
  const [global, ...others] = new Set(declarations.map(readGlobal));

  const isNative = declarations.some((declaration) => {
    return program.isSourceFileDefaultLibrary(declaration.getSourceFile());
  });

  return isNative && !isNonEmptyArray(others) ? global : undefined;
}

/**
 * Reads the path of the native method `node` takes from its object's type, as
 * `Array.prototype.map` for `items.map`, `undefined` for any other member and
 * for what is read from a native method itself, as `call` when borrowing it.
 */
export function readMethodPath(
  sourceCode: SourceCode,
  services: Services,
  node: NodeOf<"MemberExpression">,
): string | undefined {
  const name = getPropertyName(node, sourceCode.getScope(node));

  if (name == null || node.object.type === "Super") {
    return;
  }

  const type = services
    .getTypeAtLocation(node.object as TypeNode)
    .getNonNullableType();

  if (readNativeGlobal(services, type.getSymbol()) !== undefined) {
    return;
  }

  const global = readNativeGlobal(services, type.getProperty(name));

  return global === undefined ? undefined : `${global}.prototype.${name}`;
}
