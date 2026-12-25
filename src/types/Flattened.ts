import type { IsNever } from "#types/IsNever.ts";
import type { MethodName } from "#types/MethodName.ts";
import type { Simplify } from "#types/Simplify.ts";
import type { UnionToIntersection } from "#types/UnionToIntersection.ts";

type DataObject<Value> = [Value] extends [Function]
  ? never
  : [Value] extends [object]
    ? IsNever<keyof Value, never, IsNever<MethodName<Value>, Value, never>>
    : never;

type FlattenedEntries<
  Target,
  Separator extends string,
  Prefix extends string,
> = PropertyKey extends keyof Target
  ? Record<string, unknown>
  : {
      [Key in keyof Target & (string | number)]: Target[Key] extends
        Record<string, unknown> | DataObject<Target[Key]>
        ? FlattenedEntries<
            Target[Key],
            Separator,
            `${Prefix}${Key}${Separator}`
          >
        : { [Path in `${Prefix}${Key}`]: Target[Key] };
    }[keyof Target & (string | number)];

/**
 * The object `flatten` returns for a string separator: the leaves of nested
 * object types at the root, keyed by their joined path. A nested interface or
 * class without methods counts as an object to flatten, though `flatten` keeps
 * class instances whole.
 */
export type Flattened<Target, Separator extends string> = IsNever<
  keyof Target,
  {},
  Simplify<UnionToIntersection<FlattenedEntries<Target, Separator, "">>>
>;
