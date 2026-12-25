import type { emptiable } from "#modules/protocol/symbols";

/**
 * An object stating whether it is empty, as a boolean or a method returning one.
 */
export interface Emptiable<IsEmpty extends boolean = boolean> {
  [emptiable]: IsEmpty | (() => IsEmpty);
}
