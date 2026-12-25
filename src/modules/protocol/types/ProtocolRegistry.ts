import type { callable, countable, emptiable } from "#modules/protocol/symbols";
import type { Callable } from "#modules/protocol/types/Callable.ts";
import type { Countable } from "#modules/protocol/types/Countable.ts";
import type { Emptiable } from "#modules/protocol/types/Emptiable.ts";
import type { Primitive } from "#types";

/**
 * Maps each protocol's symbol to what its implementers hold, typing
 * `implementsProtocol`. Augment it through `@auaust/toolkit/protocol`
 * to add a protocol.
 */
export interface ProtocolRegistry {
  [Symbol.asyncIterator]: AsyncIterable<any>;
  [Symbol.hasInstance]: {
    [Symbol.hasInstance]<T>(
      this: new (...args: any[]) => T,
      value: any,
    ): value is T;
    [Symbol.hasInstance](value: any): boolean;
  };
  [Symbol.isConcatSpreadable]: {
    [Symbol.isConcatSpreadable]: boolean;
  };
  [Symbol.iterator]: Iterable<any>;
  [Symbol.match]: {
    [Symbol.match](string: string): RegExpMatchArray | null;
  };
  [Symbol.matchAll]: {
    [Symbol.matchAll](string: string): IterableIterator<RegExpMatchArray>;
  };
  [Symbol.replace]: {
    [Symbol.replace](
      string: string,
      replacement: string | ((substring: string, ...args: any[]) => string),
    ): string;
  };
  [Symbol.search]: {
    [Symbol.search](string: string): number;
  };
  [Symbol.species]: {
    readonly [Symbol.species]: Function | null;
  };
  [Symbol.split]: {
    [Symbol.split](string: string, limit?: number): string[];
  };
  [Symbol.toPrimitive]: {
    [Symbol.toPrimitive](hint: "default" | "number" | "string"): Primitive;
  };
  [Symbol.toStringTag]: {
    readonly [Symbol.toStringTag]: string;
  };
  [Symbol.unscopables]: {
    readonly [Symbol.unscopables]: object;
  };
  [callable]: Callable;
  [countable]: Countable;
  [emptiable]: Emptiable;
}
