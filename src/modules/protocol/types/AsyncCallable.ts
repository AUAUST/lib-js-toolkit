import type { Callable } from "#modules/protocol/types/Callable.ts";

export type AsyncCallable<
  Return = any,
  Arguments extends readonly any[] = any[],
  This = any,
> = Callable<Promise<Return>, Arguments, This>;
