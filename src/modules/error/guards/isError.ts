import { getTag } from "#modules/object/utils/getTag.ts";

// eslint-disable-next-line engrenage/thrown-errors -- the block names the `Error.isError` builtin and throws nothing
/**
 * Tells whether the candidate is a native error, subclasses and errors from other
 * realms included: `Error.isError` itself where the runtime has it. Elsewhere, it
 * reads the `"Error"` tag, which `Symbol.toStringTag` can spoof; a value whose
 * tag cannot be read is not an error.
 *
 * @pure
 * @native equal Error.isError
 */
export const isError = (
  /* @__PURE__ */ Reflect.get(Error, "isError") ?? isTaggedError
);

function isTaggedError(candidate: unknown): candidate is Error {
  try {
    return getTag(candidate) === "[object Error]";
  } catch {
    return false;
  }
}
