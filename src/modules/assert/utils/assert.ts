import { AssertionError } from "#errors/AssertionError.ts";
import { assertArray } from "#modules/assert/utils/assertArray.ts";
import { assertArrayLike } from "#modules/assert/utils/assertArrayLike.ts";
import { assertAsyncFunction } from "#modules/assert/utils/assertAsyncFunction.ts";
import { assertAsyncGeneratorFunction } from "#modules/assert/utils/assertAsyncGeneratorFunction.ts";
import { assertBigInt } from "#modules/assert/utils/assertBigInt.ts";
import { assertBlankString } from "#modules/assert/utils/assertBlankString.ts";
import { assertBoolean } from "#modules/assert/utils/assertBoolean.ts";
import { assertCallable } from "#modules/assert/utils/assertCallable.ts";
import { assertCallableMember } from "#modules/assert/utils/assertCallableMember.ts";
import { assertConstructible } from "#modules/assert/utils/assertConstructible.ts";
import { assertContainer } from "#modules/assert/utils/assertContainer.ts";
import { assertEmptyArray } from "#modules/assert/utils/assertEmptyArray.ts";
import { assertEmptyString } from "#modules/assert/utils/assertEmptyString.ts";
import { assertError } from "#modules/assert/utils/assertError.ts";
import { assertFinite } from "#modules/assert/utils/assertFinite.ts";
import { assertFunction } from "#modules/assert/utils/assertFunction.ts";
import { assertGeneratorFunction } from "#modules/assert/utils/assertGeneratorFunction.ts";
import { assertInteger } from "#modules/assert/utils/assertInteger.ts";
import { assertIterable } from "#modules/assert/utils/assertIterable.ts";
import { assertMethod } from "#modules/assert/utils/assertMethod.ts";
import { assertMinLength } from "#modules/assert/utils/assertMinLength.ts";
import { assertNaN } from "#modules/assert/utils/assertNaN.ts";
import { assertNonEmptyArray } from "#modules/assert/utils/assertNonEmptyArray.ts";
import { assertNonEmptyString } from "#modules/assert/utils/assertNonEmptyString.ts";
import { assertNotArray } from "#modules/assert/utils/assertNotArray.ts";
import { assertNotBigInt } from "#modules/assert/utils/assertNotBigInt.ts";
import { assertNotBoolean } from "#modules/assert/utils/assertNotBoolean.ts";
import { assertNotFunction } from "#modules/assert/utils/assertNotFunction.ts";
import { assertNotNull } from "#modules/assert/utils/assertNotNull.ts";
import { assertNotNullish } from "#modules/assert/utils/assertNotNullish.ts";
import { assertNotNumber } from "#modules/assert/utils/assertNotNumber.ts";
import { assertNotObject } from "#modules/assert/utils/assertNotObject.ts";
import { assertNotString } from "#modules/assert/utils/assertNotString.ts";
import { assertNotSymbol } from "#modules/assert/utils/assertNotSymbol.ts";
import { assertNotUndefined } from "#modules/assert/utils/assertNotUndefined.ts";
import { assertNull } from "#modules/assert/utils/assertNull.ts";
import { assertNullish } from "#modules/assert/utils/assertNullish.ts";
import { assertNumber } from "#modules/assert/utils/assertNumber.ts";
import { assertNumeric } from "#modules/assert/utils/assertNumeric.ts";
import { assertObject } from "#modules/assert/utils/assertObject.ts";
import { assertPlainObject } from "#modules/assert/utils/assertPlainObject.ts";
import { assertPrimitive } from "#modules/assert/utils/assertPrimitive.ts";
import { assertPromise } from "#modules/assert/utils/assertPromise.ts";
import { assertPromiseLike } from "#modules/assert/utils/assertPromiseLike.ts";
import { assertPropertyComposer } from "#modules/assert/utils/assertPropertyComposer.ts";
import { assertPropertyKey } from "#modules/assert/utils/assertPropertyKey.ts";
import { assertRegisteredSymbol } from "#modules/assert/utils/assertRegisteredSymbol.ts";
import { assertSafeInteger } from "#modules/assert/utils/assertSafeInteger.ts";
import { assertScalar } from "#modules/assert/utils/assertScalar.ts";
import { assertString } from "#modules/assert/utils/assertString.ts";
import { assertSymbol } from "#modules/assert/utils/assertSymbol.ts";
import { assertUndefined } from "#modules/assert/utils/assertUndefined.ts";
import { not } from "#modules/assert/utils/not.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";
import { assign } from "#modules/object/utils/assign.ts";

/**
 * The type of `assert`: callable on a condition, with every assertion attached.
 */
export interface Assert {
  (condition: unknown, message?: string): asserts condition;
  readonly not: typeof not;
  readonly isArray: typeof assertArray;
  readonly isArrayLike: typeof assertArrayLike;
  readonly isBigInt: typeof assertBigInt;
  readonly isBlankString: typeof assertBlankString;
  readonly isBoolean: typeof assertBoolean;
  readonly isCallable: typeof assertCallable;
  readonly isCallableMember: typeof assertCallableMember;
  readonly isConstructible: typeof assertConstructible;
  readonly isAsyncGeneratorFunction: typeof assertAsyncGeneratorFunction;
  readonly isGeneratorFunction: typeof assertGeneratorFunction;
  readonly isAsyncFunction: typeof assertAsyncFunction;
  readonly isContainer: typeof assertContainer;
  readonly isEmptyArray: typeof assertEmptyArray;
  readonly isEmptyString: typeof assertEmptyString;
  readonly isError: typeof assertError;
  readonly isFinite: typeof assertFinite;
  readonly isFunction: typeof assertFunction;
  readonly isInteger: typeof assertInteger;
  readonly isIterable: typeof assertIterable;
  readonly isMethod: typeof assertMethod;
  readonly isMinLength: typeof assertMinLength;
  readonly isNaN: typeof assertNaN;
  readonly isNonEmptyArray: typeof assertNonEmptyArray;
  readonly isNonEmptyString: typeof assertNonEmptyString;
  readonly isNotArray: typeof assertNotArray;
  readonly isNotBigInt: typeof assertNotBigInt;
  readonly isNotBoolean: typeof assertNotBoolean;
  readonly isNotFunction: typeof assertNotFunction;
  readonly isNotNull: typeof assertNotNull;
  readonly isNotNullish: typeof assertNotNullish;
  readonly isNotNumber: typeof assertNotNumber;
  readonly isNotObject: typeof assertNotObject;
  readonly isNotString: typeof assertNotString;
  readonly isNotSymbol: typeof assertNotSymbol;
  readonly isNotUndefined: typeof assertNotUndefined;
  readonly isNull: typeof assertNull;
  readonly isNullish: typeof assertNullish;
  readonly isNumber: typeof assertNumber;
  readonly isNumeric: typeof assertNumeric;
  readonly isObject: typeof assertObject;
  readonly isPlainObject: typeof assertPlainObject;
  readonly isPrimitive: typeof assertPrimitive;
  readonly isPromise: typeof assertPromise;
  readonly isPromiseLike: typeof assertPromiseLike;
  readonly isPropertyComposer: typeof assertPropertyComposer;
  readonly isPropertyKey: typeof assertPropertyKey;
  readonly isRegisteredSymbol: typeof assertRegisteredSymbol;
  readonly isSafeInteger: typeof assertSafeInteger;
  readonly isScalar: typeof assertScalar;
  readonly isString: typeof assertString;
  readonly isSymbol: typeof assertSymbol;
  readonly isUndefined: typeof assertUndefined;
}

/**
 * @throws {AssertionError} when the condition is falsy; every assertion is
 * attached. Importing it bundles them all.
 * @pure
 */
export const assert: Assert = /* @__PURE__ */ assign<
  (condition: unknown, message?: string) => asserts condition,
  [Omit<Assert, never>]
>(
  function assert(condition: unknown, message?: string): asserts condition {
    if (!condition) {
      throw new AssertionError(
        message ?? receivedMessage("Assertion failed", condition),
      );
    }
  },
  {
    not,
    isArray: assertArray,
    isArrayLike: assertArrayLike,
    isBigInt: assertBigInt,
    isBlankString: assertBlankString,
    isBoolean: assertBoolean,
    isCallable: assertCallable,
    isCallableMember: assertCallableMember,
    isConstructible: assertConstructible,
    isAsyncGeneratorFunction: assertAsyncGeneratorFunction,
    isGeneratorFunction: assertGeneratorFunction,
    isAsyncFunction: assertAsyncFunction,
    isContainer: assertContainer,
    isEmptyArray: assertEmptyArray,
    isEmptyString: assertEmptyString,
    isError: assertError,
    isFinite: assertFinite,
    isFunction: assertFunction,
    isInteger: assertInteger,
    isIterable: assertIterable,
    isMethod: assertMethod,
    isMinLength: assertMinLength,
    isNaN: assertNaN,
    isNonEmptyArray: assertNonEmptyArray,
    isNonEmptyString: assertNonEmptyString,
    isNotArray: assertNotArray,
    isNotBigInt: assertNotBigInt,
    isNotBoolean: assertNotBoolean,
    isNotFunction: assertNotFunction,
    isNotNull: assertNotNull,
    isNotNullish: assertNotNullish,
    isNotNumber: assertNotNumber,
    isNotObject: assertNotObject,
    isNotString: assertNotString,
    isNotSymbol: assertNotSymbol,
    isNotUndefined: assertNotUndefined,
    isNull: assertNull,
    isNullish: assertNullish,
    isNumber: assertNumber,
    isNumeric: assertNumeric,
    isObject: assertObject,
    isPlainObject: assertPlainObject,
    isPrimitive: assertPrimitive,
    isPromise: assertPromise,
    isPromiseLike: assertPromiseLike,
    isPropertyComposer: assertPropertyComposer,
    isPropertyKey: assertPropertyKey,
    isRegisteredSymbol: assertRegisteredSymbol,
    isSafeInteger: assertSafeInteger,
    isScalar: assertScalar,
    isString: assertString,
    isSymbol: assertSymbol,
    isUndefined: assertUndefined,
  },
);
