import type { MethodName } from "#types/MethodName.ts";

/**
 * `Target` with only its methods, `Callable` members included.
 */
export type Methods<Target extends object> = Pick<Target, MethodName<Target>>;
