import { toPromise } from "#modules/async/utils/toPromise.ts";
import type { Maybe } from "#types";

/**
 * Waits for every value of an iterable to settle, then resolves to the values
 * fulfilled and the reasons rejected, each in source order; it never rejects
 * for a rejected value. Non-promise values count as fulfilled and functions are
 * never called. A nullish iterable resolves to `undefined`.
 *
 * @pure
 * @native variant Promise.allSettled
 */
export function awaitAllSettled<Value>(
  values: Iterable<Value> & object,
): Promise<[values: Awaited<Value>[], reasons: unknown[]]>;
export function awaitAllSettled<Value>(
  values: Maybe<Iterable<Value> & object>,
): Promise<[values: Awaited<Value>[], reasons: unknown[]] | undefined>;
export function awaitAllSettled(
  values: Maybe<Iterable<unknown> & object>,
): Promise<[values: unknown[], reasons: unknown[]] | undefined> {
  if (values == null) {
    return toPromise(undefined);
  }

  return Promise.allSettled(values).then((results) => {
    const fulfilled: unknown[] = [];
    const rejected: unknown[] = [];

    for (const result of results) {
      if (result.status === "fulfilled") {
        fulfilled.push(result.value);
      } else {
        rejected.push(result.reason);
      }
    }

    return [fulfilled, rejected];
  });
}
