/**
 * The type of a property once a missing one is set to `Fallback`: an optional
 * one can hold either, a required one keeps its type.
 */
export type InitializedProperty<
  Target,
  Key extends PropertyKey,
  Fallback,
> = Target extends unknown
  ? Key extends keyof Target
    ? {} extends Pick<Target, Key>
      ? Target[Key] | Fallback
      : Target[Key]
    : Fallback
  : never;
