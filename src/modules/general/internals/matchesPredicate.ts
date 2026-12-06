import { isCallable } from "#modules/function/guards/isCallable.ts";
import { call } from "#modules/function/utils/call.ts";
import { sameValueZero } from "#modules/general/utils/sameValueZero.ts";
import { matches } from "#modules/predicate/utils/matches.ts";

/**
 * Tests one `match` predicate against the target: a callable's truthy result,
 * SameValueZero equality, or a `RegExp` tested from the start of a string target.
 *
 * @confined
 */
export function matchesPredicate(predicate: unknown, target: unknown): boolean {
  return (
    (isCallable(predicate) && Boolean(call(predicate, target))) ||
    sameValueZero(predicate, target) ||
    (predicate instanceof RegExp && matches(predicate)(target))
  );
}
