import type { ParserServicesWithTypeInformation } from "@typescript-eslint/parser";
import type { Signature as TypeSignature } from "typescript";

import { acceptsCount } from "#extensions/eslint/internals/acceptsCount.ts";
import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";
import type { NodeOf, Relation } from "#extensions/eslint/types";
import type { Signature } from "#extensions/relations/types";

type Services = ParserServicesWithTypeInformation;

type TypeNode = Parameters<Services["getTypeAtLocation"]>[0];

function countParameters({ parameters }: TypeSignature): number {
  const declaration = parameters.at(-1)?.valueDeclaration;

  const isBounded = (
    parameters.length === 0 ||
    (declaration !== undefined &&
      (!("dotDotDotToken" in declaration) ||
        declaration.dotDotDotToken == null))
  );

  return isBounded ? parameters.length : Infinity;
}

/**
 * Tells whether `node` is a function surely ignoring whatever a helper passing
 * `passed` arguments leaves out.
 */
function fitsCallback(
  services: Services,
  node: NodeOf<"CallExpression">["arguments"][number],
  passed: number | null,
): boolean {
  const signatures = services
    .getTypeAtLocation(node as TypeNode)
    .getCallSignatures();

  return (
    isNonEmptyArray(signatures) &&
    signatures.every((signature) => {
      return countParameters(signature) <= (passed ?? Infinity);
    })
  );
}

/**
 * Tells whether a helper taking the object of a method call first surely takes
 * the call's arguments after it, wanting as much of a callback as the method.
 */
export function fitsMethodCall(
  services: Services,
  call: NodeOf<"CallExpression">,
  relation: Relation,
): boolean {
  const signatures: readonly Signature[] = relation.signatures;

  return signatures.some((signature) => {
    return (
      acceptsCount(signature, call, 1) &&
      call.arguments.every((node, index) => {
        const position = String(index + 1);
        const passed = getOwn(signature.callbacks, position);

        return passed === undefined
          ? signatures.every(({ callbacks }) => {
              return getOwn(callbacks, position) === undefined;
            })
          : fitsCallback(services, node, passed);
      })
    );
  });
}
