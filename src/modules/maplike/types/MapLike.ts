import type { ReadonlyMapLike } from "#modules/maplike/types/ReadonlyMapLike.ts";
import type { WritableMapLike } from "#modules/maplike/types/WritableMapLike.ts";

/**
 * A keyed store that can be read and written, such as a `Map` or a `WeakMap`.
 */
export interface MapLike<Key, Value>
  extends ReadonlyMapLike<Key, Value>, WritableMapLike<Key, Value> {}
