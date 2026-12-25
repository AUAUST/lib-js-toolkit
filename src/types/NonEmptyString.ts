/**
 * `Value`, or `never` when it is `""`. `string` stays as is, as no type
 * excludes the empty string.
 */
export type NonEmptyString<Value extends string = string> = Value extends ""
  ? never
  : Value;
