import { isCallable } from "#modules/function/guards/isCallable.ts";
import { call } from "#modules/function/utils/call.ts";
import { orderScalars } from "#modules/general/internals/orderScalars.ts";
import { resolveCustomOperator } from "#modules/general/internals/resolveCustomOperator.ts";
import { empty } from "#modules/general/utils/empty.ts";
import { filled } from "#modules/general/utils/filled.ts";
import { toStringOrTag } from "#modules/string/utils/toStringOrTag.ts";
import type { Callee, IsLiteral, KeyAsString } from "#types";

export type Operator = BinaryOperator | UnaryOperator | OperatorFn;

export type UnaryOperator = "filled" | "empty";

export type BinaryOperator =
  // The two values resolve to the same string
  | "="
  // The two values are loosely equal
  | "=="
  | "==="
  | "!="
  | "!=="
  | "<"
  | "<="
  | ">"
  | ">="
  // The two values resolve to different boolean states
  | "!"
  // The two values resolve to the same boolean state
  | "!!";

export type OperatorFn = Callee<boolean, [a: unknown, b: unknown]>;

export type CustomOperators<OperatorKey extends string = string> = Record<
  OperatorKey,
  OperatorFn | boolean | null | undefined
>;

export type DisabledOperators<C extends CustomOperators> = {
  [K in keyof C]: C[K] extends null | undefined ? K : never;
}[keyof C];

export type AvailableOperators<C extends CustomOperators> =
  | IsLiteral<
      keyof C,
      Exclude<BinaryOperator | UnaryOperator | keyof C, DisabledOperators<C>>,
      BinaryOperator | UnaryOperator | KeyAsString<C>
    >
  | OperatorFn;

/** @pure */
export function compare<Operators extends CustomOperators>(
  a: unknown,
  operator: AvailableOperators<Operators>,
  b: unknown,
  customOperators: Operators,
): boolean;
export function compare(
  value: unknown,
  operator: UnaryOperator,
  ignored?: unknown,
): boolean;
export function compare(a: unknown, operator: Operator, b: unknown): boolean;
export function compare(
  a: any,
  operator: Operator | string,
  b?: any,
  customOperators?: CustomOperators,
): boolean {
  if (isCallable(operator)) {
    return !!call(operator, a, b);
  }

  const customResult = resolveCustomOperator(operator, customOperators, a, b);

  if (customResult !== undefined) {
    return customResult;
  }

  switch (operator) {
    case "=": {
      return resolvesToSameString(a, b);
    }

    case "==": {
      // eslint-disable-next-line engrenage/no-loose-equal -- implements the "==" operator
      return a == b;
    }

    case "===": {
      return a === b;
    }

    case "!=": {
      // eslint-disable-next-line engrenage/no-loose-equal -- implements the "!=" operator
      return a != b;
    }

    case "!==": {
      return a !== b;
    }

    case "!": {
      return !a === !!b;
    }

    case "!!": {
      return !a === !b;
    }

    case "filled": {
      return filled(a);
    }

    case "empty": {
      return empty(a);
    }
  }

  const order = orderScalars(a, b);

  switch (operator) {
    case "<": {
      return order === -1;
    }

    case "<=": {
      return order === -1 || order === 0;
    }

    case ">": {
      return order === 1;
    }

    case ">=": {
      return order === 1 || order === 0;
    }
  }

  throw new TypeError(`Unknown operator '${operator}'`);
}

function resolvesToSameString(a: unknown, b: unknown): boolean {
  if (empty(a) && empty(b)) {
    return true;
  }

  if (a == null || b == null) {
    return false;
  }

  return toStringOrTag(a) === toStringOrTag(b);
}
