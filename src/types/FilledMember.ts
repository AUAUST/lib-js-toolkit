import type {
  Countable,
  Emptiable,
  EmptyCountable,
} from "#modules/protocol/types";
import type { FilledContainer } from "#types/FilledContainer.ts";
import type { NonBlankString } from "#types/NonBlankString.ts";

/**
 * The form of `Value` that `filled` accepts, `never` when it has none.
 */
export type FilledMember<Value> = Value extends null | undefined
  ? never
  : Value extends number | bigint | boolean | symbol
    ? Value
    : Value extends string
      ? NonBlankString<Value>
      : Value extends Emptiable<true>
        ? never
        : Value extends Emptiable<false>
          ? Value
          : Value extends Emptiable
            ? Emptiable<false>
            : Value extends Countable
              ? Value extends EmptyCountable
                ? never
                : Value
              : Value extends object
                ? FilledContainer<Value>
                : string | number | bigint | boolean | symbol | object;
