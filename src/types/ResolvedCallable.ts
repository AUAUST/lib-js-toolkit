import type { Callable } from "#modules/protocol/types/Callable.ts";
import type { Callee } from "#types/Callee.ts";

export type ResolvedCallable<T extends Callee> = T extends Callable<
  infer Return,
  infer Arguments,
  infer This
>
  ? (this: This, ...args: Arguments) => Return
  : T extends (...args: any[]) => any
    ? T
    : never;
