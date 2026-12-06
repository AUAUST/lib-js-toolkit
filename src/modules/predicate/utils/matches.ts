import { isString } from "#modules/string/guards/isString.ts";

/**
 * Returns `function matched`, telling whether its candidate is a string
 * `pattern` matches, a sticky pattern only at its start. Never reads or changes
 * `pattern.lastIndex`.
 *
 * @pure
 */
export function matches(
  pattern: RegExp,
): (candidate: unknown) => candidate is string {
  const tester = new RegExp(pattern);

  return function matched(candidate: unknown): candidate is string {
    if (!isString(candidate)) {
      return false;
    }

    tester.lastIndex = 0;

    return tester.test(candidate);
  };
}
