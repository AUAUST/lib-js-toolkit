/**
 * An array of at least `Length` items. A negative or non-literal length
 * gives a plain array.
 */
export type MinLengthTuple<
  Item,
  Length extends number,
  Accumulator extends Item[] = [],
> = number extends Length
  ? Item[]
  : `${Length}` extends `-${string}`
    ? Item[]
    : Accumulator["length"] extends Length
      ? [...Accumulator, ...Item[]]
      : MinLengthTuple<Item, Length, [...Accumulator, Item]>;
