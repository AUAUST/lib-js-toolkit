import type {
  Countable,
  Emptiable,
  EmptyCountable,
} from "#modules/protocol/types";
import type { BlankString } from "#types/BlankString.ts";
import type { EmptyContainer } from "#types/EmptyContainer.ts";
import type { EmptyValue } from "#types/EmptyValue.ts";

export type EmptyMember<Value> = Value extends null | undefined
  ? Value
  : Value extends number | bigint | boolean | symbol
    ? never
    : Value extends string
      ? BlankString<Value>
      : Value extends Emptiable<false>
        ? never
        : Value extends Emptiable
          ? Emptiable<true>
          : Value extends Countable
            ? EmptyCountable
            : Value extends object
              ? EmptyContainer<Value>
              : | EmptyValue
                | BlankString
                | EmptyCountable
                | { length: 0 }
                | { size: 0 };
