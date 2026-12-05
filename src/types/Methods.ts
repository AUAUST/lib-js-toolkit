import type { MethodName } from "#types/MethodName.ts";

export type Methods<Target extends object> = Pick<Target, MethodName<Target>>;
