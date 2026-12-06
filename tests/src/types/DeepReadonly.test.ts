import { describe, expectTypeOf, test } from "vitest";

import type { DeepReadonly } from "@auaust/toolkit/types";

describe("DeepReadonly", () => {
  test("makes every level readonly", () => {
    expectTypeOf<
      DeepReadonly<{ a: { b: number[] }; t: [1, { c: "c" }] }>
    >().toEqualTypeOf<{
      readonly a: { readonly b: readonly number[] };
      readonly t: readonly [1, { readonly c: "c" }];
    }>();
  });

  test("passes primitives through", () => {
    expectTypeOf<DeepReadonly<1>>().toEqualTypeOf<1>();

    expectTypeOf<DeepReadonly<string | undefined>>().toEqualTypeOf<
      string | undefined
    >();

    expectTypeOf<DeepReadonly<{ a: 1 | null }>>().toEqualTypeOf<{
      readonly a: 1 | null;
    }>();
  });

  test("passes functions through", () => {
    type Callback = (value: number) => string;

    expectTypeOf<DeepReadonly<Callback>>().toEqualTypeOf<Callback>();

    expectTypeOf<DeepReadonly<{ f: Callback }>>().toEqualTypeOf<{
      readonly f: Callback;
    }>();
  });
});
