import { StateError } from "#errors/StateError.ts";

/**
 * The error of an attempt to change an object through its `readonly` proxy.
 */
export class ReadonlyError extends StateError {
  public readonly name: string = "ReadonlyError";
}
