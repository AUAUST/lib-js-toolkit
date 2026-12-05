import type { Countable } from "#modules/protocol/types/Countable.ts";
import type { Emptiable } from "#modules/protocol/types/Emptiable.ts";
import type { EmptyCountable } from "#modules/protocol/types/EmptyCountable.ts";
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
