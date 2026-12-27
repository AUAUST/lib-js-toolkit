import { getOwn } from "#modules/object/utils/getOwn.ts";

const globals = {
  CallableFunction: "Function",
  ConcatArray: "ConcatArray",
  CSSNumericArray: "CSSNumericArray",
  CSSUnparsedValue: "CSSUnparsedValue",
  IteratorObject: "Iterator",
  NewableFunction: "Function",
  Object: "Object",
  ReadonlyArray: "Array",
  ReadonlyMap: "Map",
  ReadonlySet: "Set",
  WeakMap: "WeakMap",
};

/**
 * Finds the global whose instances an interface of TypeScript's libraries stands
 * for, the interface itself when they are of no other global, `undefined` when
 * the project has not ruled on it.
 *
 * @pure
 */
export function findInterfaceGlobal(name: string): string | undefined {
  return getOwn(globals, name);
}
