import type { Signature } from "#types/Signature.ts";

export type ReadonlyFunction<Target extends Function> = Signature<Target> & {
  readonly [Key in keyof Target]: Target[Key];
};
