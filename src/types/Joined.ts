type JoinedItem<Item> = Item extends null | undefined
  ? ""
  : Item extends boolean
    ? `${Item}`
    : Item extends string | number
      ? string extends Item
        ? string
        : number extends Item
          ? string
          : `${Item}`
      : string;

type JoinedRest<
  Items extends readonly unknown[],
  Separator extends string,
  Head extends string,
> = Items extends readonly []
  ? Head
  : Items extends readonly [infer Item, ...infer Rest]
    ? JoinedItem<Item> extends infer Part extends string
      ? string extends Part
        ? string
        : JoinedRest<Rest, Separator, `${Head}${Separator}${Part}`>
      : never
    : string;

/**
 * The string a tuple of literals joins into with a literal separator, as
 * `Array.prototype.join`; any wide part widens the result to `string`.
 */
export type Joined<
  Items extends readonly unknown[],
  Separator extends string,
> = string extends Separator
  ? string
  : Separator extends unknown
    ? Items extends readonly []
      ? ""
      : Items extends readonly [infer Item, ...infer Rest]
        ? JoinedItem<Item> extends infer Head extends string
          ? string extends Head
            ? string
            : JoinedRest<Rest, Separator, Head>
          : never
        : string
    : never;
