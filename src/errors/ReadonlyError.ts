import { StateError } from "#errors/StateError.ts";

export class ReadonlyError extends StateError {
  public readonly name: string = "ReadonlyError";
}
