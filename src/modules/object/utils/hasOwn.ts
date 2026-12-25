type OwnProperty<Target, Key extends PropertyKey> = Key extends keyof Target
  ? Required<Pick<Target, Key>>
  : Record<Key, unknown>;

type HasOwn = <Target, Key extends PropertyKey>(
  target: Target,
  key: Key,
) => target is Target & OwnProperty<Target, Key>;

/**
 * `Object.hasOwn`, narrowing `target[key]` to the type `target` declares or
 * indexes for `key`, minus the `undefined` an optional property adds, or
 * `unknown` without one.
 *
 * @pure
 * @native equal Object.hasOwn
 */
export const hasOwn = /* @__PURE__ */ Reflect.get(Object, "hasOwn") as HasOwn;
