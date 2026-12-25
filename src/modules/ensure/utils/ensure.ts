import { AssertionError } from "#errors/AssertionError.ts";
import { ensureArray } from "#modules/ensure/utils/ensureArray.ts";
import { ensureArrayLike } from "#modules/ensure/utils/ensureArrayLike.ts";
import { ensureAsyncFunction } from "#modules/ensure/utils/ensureAsyncFunction.ts";
import { ensureAsyncGeneratorFunction } from "#modules/ensure/utils/ensureAsyncGeneratorFunction.ts";
import { ensureBigInt } from "#modules/ensure/utils/ensureBigInt.ts";
import { ensureBlankString } from "#modules/ensure/utils/ensureBlankString.ts";
import { ensureBoolean } from "#modules/ensure/utils/ensureBoolean.ts";
import { ensureCallable } from "#modules/ensure/utils/ensureCallable.ts";
import { ensureCallableMember } from "#modules/ensure/utils/ensureCallableMember.ts";
import { ensureConstructible } from "#modules/ensure/utils/ensureConstructible.ts";
import { ensureContainer } from "#modules/ensure/utils/ensureContainer.ts";
import { ensureEmptyArray } from "#modules/ensure/utils/ensureEmptyArray.ts";
import { ensureEmptyString } from "#modules/ensure/utils/ensureEmptyString.ts";
import { ensureError } from "#modules/ensure/utils/ensureError.ts";
import { ensureFinite } from "#modules/ensure/utils/ensureFinite.ts";
import { ensureFunction } from "#modules/ensure/utils/ensureFunction.ts";
import { ensureGeneratorFunction } from "#modules/ensure/utils/ensureGeneratorFunction.ts";
import { ensureInteger } from "#modules/ensure/utils/ensureInteger.ts";
import { ensureIterable } from "#modules/ensure/utils/ensureIterable.ts";
import { ensureMethod } from "#modules/ensure/utils/ensureMethod.ts";
import { ensureMinLength } from "#modules/ensure/utils/ensureMinLength.ts";
import { ensureNaN } from "#modules/ensure/utils/ensureNaN.ts";
import { ensureNonEmptyArray } from "#modules/ensure/utils/ensureNonEmptyArray.ts";
import { ensureNonEmptyString } from "#modules/ensure/utils/ensureNonEmptyString.ts";
import { ensureNotArray } from "#modules/ensure/utils/ensureNotArray.ts";
import { ensureNotBigInt } from "#modules/ensure/utils/ensureNotBigInt.ts";
import { ensureNotBoolean } from "#modules/ensure/utils/ensureNotBoolean.ts";
import { ensureNotFunction } from "#modules/ensure/utils/ensureNotFunction.ts";
import { ensureNotNull } from "#modules/ensure/utils/ensureNotNull.ts";
import { ensureNotNullish } from "#modules/ensure/utils/ensureNotNullish.ts";
import { ensureNotNumber } from "#modules/ensure/utils/ensureNotNumber.ts";
import { ensureNotObject } from "#modules/ensure/utils/ensureNotObject.ts";
import { ensureNotString } from "#modules/ensure/utils/ensureNotString.ts";
import { ensureNotSymbol } from "#modules/ensure/utils/ensureNotSymbol.ts";
import { ensureNotUndefined } from "#modules/ensure/utils/ensureNotUndefined.ts";
import { ensureNull } from "#modules/ensure/utils/ensureNull.ts";
import { ensureNullish } from "#modules/ensure/utils/ensureNullish.ts";
import { ensureNumber } from "#modules/ensure/utils/ensureNumber.ts";
import { ensureNumeric } from "#modules/ensure/utils/ensureNumeric.ts";
import { ensureObject } from "#modules/ensure/utils/ensureObject.ts";
import { ensurePlainObject } from "#modules/ensure/utils/ensurePlainObject.ts";
import { ensurePrimitive } from "#modules/ensure/utils/ensurePrimitive.ts";
import { ensurePromise } from "#modules/ensure/utils/ensurePromise.ts";
import { ensurePromiseLike } from "#modules/ensure/utils/ensurePromiseLike.ts";
import { ensurePropertyComposer } from "#modules/ensure/utils/ensurePropertyComposer.ts";
import { ensurePropertyKey } from "#modules/ensure/utils/ensurePropertyKey.ts";
import { ensureRegisteredSymbol } from "#modules/ensure/utils/ensureRegisteredSymbol.ts";
import { ensureSafeInteger } from "#modules/ensure/utils/ensureSafeInteger.ts";
import { ensureScalar } from "#modules/ensure/utils/ensureScalar.ts";
import { ensureString } from "#modules/ensure/utils/ensureString.ts";
import { ensureSymbol } from "#modules/ensure/utils/ensureSymbol.ts";
import { ensureUndefined } from "#modules/ensure/utils/ensureUndefined.ts";
import { not } from "#modules/ensure/utils/not.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";
import { assign } from "#modules/object/utils/assign.ts";
import type { Guard } from "#modules/ensure/internals/Guard.ts";

/**
 * The type of `ensure`: callable with a guard, with every `ensure`
 * helper attached.
 */
export interface Ensure {
  <Candidate, Guarded>(
    guard: Guard<Guarded>,
    candidate: Candidate,
    message?: string,
  ): Candidate & Guarded;
  readonly not: typeof not;
  readonly isArray: typeof ensureArray;
  readonly isArrayLike: typeof ensureArrayLike;
  readonly isBigInt: typeof ensureBigInt;
  readonly isBlankString: typeof ensureBlankString;
  readonly isBoolean: typeof ensureBoolean;
  readonly isCallable: typeof ensureCallable;
  readonly isCallableMember: typeof ensureCallableMember;
  readonly isConstructible: typeof ensureConstructible;
  readonly isAsyncGeneratorFunction: typeof ensureAsyncGeneratorFunction;
  readonly isGeneratorFunction: typeof ensureGeneratorFunction;
  readonly isAsyncFunction: typeof ensureAsyncFunction;
  readonly isContainer: typeof ensureContainer;
  readonly isEmptyArray: typeof ensureEmptyArray;
  readonly isEmptyString: typeof ensureEmptyString;
  readonly isError: typeof ensureError;
  readonly isFinite: typeof ensureFinite;
  readonly isFunction: typeof ensureFunction;
  readonly isInteger: typeof ensureInteger;
  readonly isIterable: typeof ensureIterable;
  readonly isMethod: typeof ensureMethod;
  readonly isMinLength: typeof ensureMinLength;
  readonly isNaN: typeof ensureNaN;
  readonly isNonEmptyArray: typeof ensureNonEmptyArray;
  readonly isNonEmptyString: typeof ensureNonEmptyString;
  readonly isNotArray: typeof ensureNotArray;
  readonly isNotBigInt: typeof ensureNotBigInt;
  readonly isNotBoolean: typeof ensureNotBoolean;
  readonly isNotFunction: typeof ensureNotFunction;
  readonly isNotNull: typeof ensureNotNull;
  readonly isNotNullish: typeof ensureNotNullish;
  readonly isNotNumber: typeof ensureNotNumber;
  readonly isNotObject: typeof ensureNotObject;
  readonly isNotString: typeof ensureNotString;
  readonly isNotSymbol: typeof ensureNotSymbol;
  readonly isNotUndefined: typeof ensureNotUndefined;
  readonly isNull: typeof ensureNull;
  readonly isNullish: typeof ensureNullish;
  readonly isNumber: typeof ensureNumber;
  readonly isNumeric: typeof ensureNumeric;
  readonly isObject: typeof ensureObject;
  readonly isPlainObject: typeof ensurePlainObject;
  readonly isPrimitive: typeof ensurePrimitive;
  readonly isPromise: typeof ensurePromise;
  readonly isPromiseLike: typeof ensurePromiseLike;
  readonly isPropertyComposer: typeof ensurePropertyComposer;
  readonly isPropertyKey: typeof ensurePropertyKey;
  readonly isRegisteredSymbol: typeof ensureRegisteredSymbol;
  readonly isSafeInteger: typeof ensureSafeInteger;
  readonly isScalar: typeof ensureScalar;
  readonly isString: typeof ensureString;
  readonly isSymbol: typeof ensureSymbol;
  readonly isUndefined: typeof ensureUndefined;
}

/**
 * Returns the candidate when the guard passes. Every `ensure` helper is attached;
 * importing it bundles them all.
 *
 * @throws {AssertionError} when the guard fails.
 * @pure
 */
export const ensure: Ensure = /* @__PURE__ */ assign(
  function ensure<Candidate, Guarded>(
    guard: Guard<Guarded>,
    candidate: Candidate,
    message?: string,
  ): Candidate & Guarded {
    if (!guard(candidate)) {
      throw new AssertionError(
        message ?? receivedMessage("Expected the guard to pass", candidate),
      );
    }

    return candidate;
  },
  {
    not,
    isArray: ensureArray,
    isArrayLike: ensureArrayLike,
    isBigInt: ensureBigInt,
    isBlankString: ensureBlankString,
    isBoolean: ensureBoolean,
    isCallable: ensureCallable,
    isCallableMember: ensureCallableMember,
    isConstructible: ensureConstructible,
    isAsyncGeneratorFunction: ensureAsyncGeneratorFunction,
    isGeneratorFunction: ensureGeneratorFunction,
    isAsyncFunction: ensureAsyncFunction,
    isContainer: ensureContainer,
    isEmptyArray: ensureEmptyArray,
    isEmptyString: ensureEmptyString,
    isError: ensureError,
    isFinite: ensureFinite,
    isFunction: ensureFunction,
    isInteger: ensureInteger,
    isIterable: ensureIterable,
    isMethod: ensureMethod,
    isMinLength: ensureMinLength,
    isNaN: ensureNaN,
    isNonEmptyArray: ensureNonEmptyArray,
    isNonEmptyString: ensureNonEmptyString,
    isNotArray: ensureNotArray,
    isNotBigInt: ensureNotBigInt,
    isNotBoolean: ensureNotBoolean,
    isNotFunction: ensureNotFunction,
    isNotNull: ensureNotNull,
    isNotNullish: ensureNotNullish,
    isNotNumber: ensureNotNumber,
    isNotObject: ensureNotObject,
    isNotString: ensureNotString,
    isNotSymbol: ensureNotSymbol,
    isNotUndefined: ensureNotUndefined,
    isNull: ensureNull,
    isNullish: ensureNullish,
    isNumber: ensureNumber,
    isNumeric: ensureNumeric,
    isObject: ensureObject,
    isPlainObject: ensurePlainObject,
    isPrimitive: ensurePrimitive,
    isPromise: ensurePromise,
    isPromiseLike: ensurePromiseLike,
    isPropertyComposer: ensurePropertyComposer,
    isPropertyKey: ensurePropertyKey,
    isRegisteredSymbol: ensureRegisteredSymbol,
    isSafeInteger: ensureSafeInteger,
    isScalar: ensureScalar,
    isString: ensureString,
    isSymbol: ensureSymbol,
    isUndefined: ensureUndefined,
  },
);
