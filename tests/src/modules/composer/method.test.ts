import { describe, expect, expectTypeOf, test } from "vitest";

import * as composer from "@auaust/toolkit/composer";
import { keys, ownDescriptor } from "@auaust/toolkit/object";

describe("method", () => {
  test("defines a non-enumerable writable method keeping its signature", () => {
    function identity<Value>(value: Value): Value {
      return value;
    }

    const result = composer.compose({}, composer.method("identity", identity));

    expect(result.identity).toBe(identity);
    expect(keys(result)).toEqual([]);
    expect(ownDescriptor(result, "identity")?.writable).toBe(true);
    expectTypeOf(result.identity).toEqualTypeOf<typeof identity>();
  });
});
