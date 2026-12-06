/**
 * Creates a fixed-capacity buffer keeping the last `capacity` values pushed,
 * each push past capacity overwriting the oldest one.
 *
 * @pure
 */
export function createRingBuffer<Item>(capacity: number) {
  const items: Item[] = [];

  // @debt A const holder in place of `let` only because engrenage charges reading an enclosing `let` as `observing`; the state is the same.
  const cursor = { start: 0 };

  /** @confined */
  function push(item: Item): void {
    if (items.length < capacity) {
      return void items.push(item);
    }

    items[cursor.start] = item;

    cursor.start = (cursor.start + 1) % capacity;
  }

  /** @confined */
  function oldest(): Item | undefined {
    return items[cursor.start];
  }

  return {
    push,
    oldest,
    get size() {
      return items.length;
    },
  };
}
