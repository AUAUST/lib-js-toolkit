/**
 * The error of an operation the current state of an object or its
 * configuration forbids.
 */
export class StateError extends TypeError {
  public readonly name: string = "StateError";
}
