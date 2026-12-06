import { toObject } from "#modules/object/utils/toObject.ts";

/**
 * Reads the source a key-sourced forwarded member resolves on `receiver`.
 *
 * @throws {TypeError} When `receiver` or the source is `null` or `undefined`.
 */
export function keySource(
  receiver: unknown,
  sourceKey: PropertyKey,
  member: PropertyKey,
): {} {
  const source: unknown = receiver == null
    ? receiver
    : Reflect.get(toObject(receiver), sourceKey, receiver);

  if (source == null) {
    throw new TypeError(
      `Cannot forward ${String(member)} from a nullish ${String(sourceKey)}.`,
    );
  }

  return source;
}
