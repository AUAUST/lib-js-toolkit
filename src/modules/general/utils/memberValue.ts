import { isCallable } from "#modules/function/guards/isCallable.ts";
import { applyWith } from "#modules/function/utils/applyWith.ts";
import type {
  Callee,
  IsNever,
  MethodName,
  MethodParameters,
  MethodReturnType,
} from "#types";

export type MemberValue<
  Target,
  Name extends keyof Target,
> = Target[Name] extends infer M ? (M extends Callee<infer R> ? R : M) : never;

/** @pure */
export function memberValue<Target, const Name extends keyof Target>(
  target: Target,
  property: Name,
  ...args: IsNever<
    MethodParameters<Target, Name>,
    [],
    MethodParameters<Target, Name>
  >
): MemberValue<Target, Name>;
export function memberValue<Target, const Name extends MethodName<Target>>(
  target: Target,
  method: Name,
  ...name: MethodParameters<Target, Name>
): MethodReturnType<Target, Name>;
export function memberValue(
  target: any,
  property: PropertyKey,
  ...args: any[]
): unknown {
  if (target == null) {
    return;
  }

  const value = target[property];

  if (isCallable(value)) {
    return applyWith(value, target, args);
  }

  return value;
}
