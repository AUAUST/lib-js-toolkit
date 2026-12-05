import type { otherObjectsLeaf, typeParents } from "#modules/guard/constants";
import type { TypeChain } from "#types/TypeChain.ts";
import type { TypeLeaf } from "#types/TypeLeaf.ts";
import type { TypeLeafTypes } from "#types/TypeLeafTypes.ts";

type TypeParents = typeof typeParents;

/**
 * Maps each type name of the type tree to the type it matches: its leaves' union,
 * or `unknown` for the root.
 */
export type TypeNames = {
  [
    Name in Exclude<keyof TypeParents, typeof otherObjectsLeaf>
  ]: TypeParents[Name] extends null
    ? unknown
    : {
        [Leaf in TypeLeaf]: Name extends TypeChain<Leaf>
          ? TypeLeafTypes[Leaf]
          : never;
      }[TypeLeaf];
};
