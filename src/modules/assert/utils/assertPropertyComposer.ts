import { AssertionError } from "#errors/AssertionError.ts";
import { isPropertyComposer } from "#modules/composer/guards/isPropertyComposer.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";
import type { PropertyComposer } from "#modules/composer/utils/property.ts";

/**
 * @throws {AssertionError} unless the candidate is a property composer;
 * narrows it in place.
 * @pure
 */
export function assertPropertyComposer(
  candidate: unknown,
  message?: string,
): asserts candidate is PropertyComposer {
  if (!isPropertyComposer(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a property composer", candidate),
    );
  }
}
