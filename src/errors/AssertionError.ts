/**
 * The error of a value failing the check of an `assert` or `ensure` helper.
 */
export class AssertionError extends TypeError {
  public readonly name: string = "AssertionError";
}
