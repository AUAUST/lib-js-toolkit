import { ReadonlyError } from "#errors/ReadonlyError.ts";
import { cache } from "#modules/function/utils/cache.ts";
import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { finalize } from "#modules/object/utils/finalize.ts";
import { toStringOrTag } from "#modules/string/utils/toStringOrTag.ts";

const readonlyHandler: ProxyHandler<object> = {
  set(target, property) {
    throw new ReadonlyError(
      `Cannot assign property '${String(property)}' to readonly '${toStringOrTag(target)}'`,
    );
  },
  deleteProperty(target, property) {
    throw new ReadonlyError(
      `Cannot delete property '${String(property)}' from readonly '${toStringOrTag(target)}'`,
    );
  },
  defineProperty(target, property) {
    throw new ReadonlyError(
      `Cannot define property '${String(property)}' on readonly '${toStringOrTag(target)}'`,
    );
  },
  preventExtensions(target) {
    throw new ReadonlyError(
      `Cannot prevent extensions on readonly '${toStringOrTag(target)}'`,
    );
  },
  setPrototypeOf(target) {
    throw new ReadonlyError(
      `Cannot set prototype of readonly '${toStringOrTag(target)}'`,
    );
  },
};

const proxies = /* @__PURE__ */ new WeakSet();

const proxyOf = /* @__PURE__ */ cache((object: object) => {
  const proxy = new Proxy(object, readonlyHandler);

  proxies.add(proxy);

  return proxy;
});

function doReadonly<Target extends readonly any[]>(
  array: Target,
): Readonly<Target>;
function doReadonly<Target>(array: Target[]): readonly Target[];
function doReadonly<Target extends object>(object: Target): Readonly<Target>;
function doReadonly(object: any): any {
  // @debt Hand-rolls `assertContainer`; adopting it throws an `AssertionError` (still a `TypeError`), an observable change for a changeset.
  if (!isContainer(object)) {
    throw new TypeError("Expected an object or function");
  }

  if (isReadonly(object)) {
    return object;
  }

  return proxyOf(object);
}

function isReadonly(object: unknown): boolean {
  return isContainer(object) && proxies.has(object);
}

/**
 * Returns a live, shallow proxy whose mutation throws a `ReadonlyError`, the
 * same one for each object; `isReadonly` detects these proxies.
 *
 * @throws {TypeError} when given a primitive.
 */
export const readonly = /* @__PURE__ */ finalize(doReadonly, {
  isReadonly,
});
