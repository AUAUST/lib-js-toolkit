import { describe, expect, expectTypeOf, test } from "vitest";

import { composer as rootComposer } from "@auaust/toolkit";
import { sleep } from "@auaust/toolkit/async";
import * as composer from "@auaust/toolkit/composer";
import { StateError } from "@auaust/toolkit/errors";
import {
  create,
  defineProperty,
  hasOwn,
  keys,
  ownDescriptor,
  proto,
} from "@auaust/toolkit/object";

import { createInstances } from "#tests/fixtures/values.ts";

describe("compose", () => {
  test("is exposed through the root's `composer` namespace", () => {
    expect(rootComposer.compose).toBe(composer.compose);
  });

  test.for(createInstances())("accepts native target %s", (target) => {
    const result = composer.compose(target, composer.value("fixture", "value"));

    expect(result).toBe(target);
    expect(result.fixture).toBe("value");
    expectTypeOf(result.fixture).toEqualTypeOf<"value">();
  });

  test("keeps the target's prototype", () => {
    const empty = composer.compose(create<{}>(null));

    const result = composer.compose(
      create<{}>(null),
      composer.value("value", 1),
    );

    expect(proto(empty)).toBeNull();
    expect(proto(result)).toBeNull();
    expect(proto(composer.compose({}))).toBe(proto({}));
    expect(result.value).toBe(1);
    expectTypeOf(result).toEqualTypeOf<{ value: 1 }>();
  });

  test("types generic getter and value maps without a cast", () => {
    function fromGetters<Getters extends Record<PropertyKey, () => unknown>>(
      getters: Getters,
    ): { readonly [Key in keyof Getters]: ReturnType<Getters[Key]> } {
      return composer.compose({}, composer.getters(getters));
    }

    function fromValues<Values extends object>(
      values: Values,
    ): { -readonly [Key in keyof Values]: Values[Key] } {
      return composer.compose({}, composer.values(values));
    }

    expect(fromGetters({ answer: () => 42 }).answer).toBe(42);
    expect(fromValues({ answer: 42 }).answer).toBe(42);
  });

  test("preserves readonly maps and declared numeric and symbol keys", () => {
    const token = Symbol("token");

    const getters = { 1: () => 42, [token]: () => "token" } as const;
    const result = composer.compose({}, composer.getters(getters));

    expect(result[1]).toBe(42);
    expect(result[token]).toBe("token");

    expectTypeOf(result).toEqualTypeOf<{
      readonly 1: number;
      readonly [token]: string;
    }>();

    const values = { answer: 42 } as const;
    const writable = composer.compose({}, composer.values(values));

    expectTypeOf(writable).toEqualTypeOf<{ answer: 42 }>();
  });

  test("preserves mixed descriptor map modifiers", () => {
    const descriptors = {
      fixed: { value: "fixed" },
      mutable: { value: 42, writable: true },
      computed: { get: () => true },
    } as const;

    const result = composer.compose({}, composer.properties(descriptors));

    expect(result.fixed).toBe("fixed");
    expect(result.mutable).toBe(42);
    expect(result.computed).toBe(true);

    expectTypeOf(result).toEqualTypeOf<{
      readonly fixed: "fixed";
      mutable: 42;
      readonly computed: boolean;
    }>();
  });

  test("composes hand-built entry arrays", () => {
    const entries: ReturnType<
      typeof composer.value<"answer", number>
    >[] = [composer.value("answer", 42)];

    const result = composer.compose({}, entries);

    expect(result.answer).toBe(42);
    expectTypeOf(result).toEqualTypeOf<{ answer: number }>();
  });

  test("extends the target in place without reading existing getters", () => {
    let reads = 0;

    const prototype = {
      inherited: true,
    };

    const base = create(prototype, {
      hidden: {
        value: 1,
        enumerable: false,
      },
      lazy: {
        get() {
          reads += 1;

          return this.value;
        },
        configurable: true,
      },
    });

    const result = composer.compose(base, composer.value("value", 2));

    expect(result).toBe(base);
    expect(reads).toBe(0);
    expect(proto(result)).toBe(prototype);

    expect(ownDescriptor(result, "hidden")).toEqual(
      ownDescriptor(base, "hidden"),
    );

    expect(result.lazy).toBe(2);
    expect(hasOwn(base, "value")).toBe(true);
  });

  test("throws on a name the target already owns", () => {
    const base = { a: 1 };

    expect(() => {
      return composer.compose(base, composer.value("a", 2));
    }).toThrow(StateError);

    expect(() => {
      return composer.compose(
        {},
        composer.value("b", 1),
        composer.getter("b", () => 2),
      );
    }).toThrow(StateError);

    const locked = defineProperty({}, "value", {
      value: 1,
    });

    expect(() => {
      return composer.compose(locked, composer.value("value", 2));
    }).toThrow(StateError);

    expect(base.a).toBe(1);
    expect(ownDescriptor(locked, "value")?.value).toBe(1);
  });

  test("shadows inherited members", () => {
    class Base {
      greet() {
        return "base";
      }
    }

    const result = composer.compose(
      new Base(),
      composer.method("greet", () => "own"),
    );

    expect(result.greet()).toBe("own");
  });

  test("gives members the descriptors of a class instance", () => {
    function run() {
      return 1;
    }

    const result = composer.compose(
      {},
      composer.method("run", run),
      composer.value("x", 1),
      composer.getter("size", () => 1),
    );

    expect(keys(result)).toEqual(["x"]);

    expect(ownDescriptor(result, "run")).toEqual({
      value: run,
      writable: true,
      enumerable: false,
      configurable: true,
    });

    expect(ownDescriptor(result, "x")).toEqual({
      value: 1,
      writable: true,
      enumerable: true,
      configurable: true,
    });

    expect(ownDescriptor(result, "size")).toEqual({
      get: expect.any(Function),
      set: undefined,
      enumerable: false,
      configurable: true,
    });
  });

  test("skips falsy entries and types their members optional", () => {
    const flag = Boolean(Math.random() < 2);

    const result = composer.compose(
      {},
      flag && composer.getters({ size: () => 1 }),
      null,
      undefined,
      false,
      composer.value("x", 1),
    );

    expect(result.size).toBe(1);
    expect(hasOwn(result, "x")).toBe(true);

    expectTypeOf(result).toEqualTypeOf<{
      readonly size?: number;
      x: 1;
    }>();

    const skipped = composer.compose({}, !flag && composer.value("x", 1));

    expect(hasOwn(skipped, "x")).toBe(false);
    expectTypeOf(skipped).toEqualTypeOf<{ x?: 1 }>();
  });

  test("infers mixed entries and preserves function signatures", async () => {
    const token = Symbol("token");

    const result = composer.compose(
      {},
      composer.value(token, undefined),
      composer.getters({
        bar() {
          return 2;
        },
        boz() {
          return true;
        },
      }),
      composer.method("async", async (value: string) => {
        await sleep(0);

        return value.length;
      }),
      composer.methods({
        meep(value = 0) {
          return value;
        },
      }),
    );

    expect(proto(result)).toBe(proto({}));
    expect(result.bar).toBe(2);
    expect(result.boz).toBe(true);
    expect(await result.async("test")).toBe(4);
    expect(result.meep()).toBe(0);

    expectTypeOf(result).toEqualTypeOf<{
      [token]: undefined;
      readonly bar: number;
      readonly boz: boolean;
      async(value: string): Promise<number>;
      meep(value?: number): number;
    }>();
  });

  test("reuses entries and preserves receivers", () => {
    const getter = composer.getter(
      "doubled",
      function (this: { count: number }) {
        return this.count * 2;
      },
    );

    const method = composer.method(
      "add",
      function (this: { count: number }, amount: number) {
        this.count += amount;

        return this.count;
      },
    );

    const first = composer.compose({ count: 2 }, getter, method);
    const second = composer.compose({ count: 10 }, getter, method);

    expect(first.add(3)).toBe(5);
    expect(first.doubled).toBe(10);
    expect(second.doubled).toBe(20);
    expect(first.add.call(second, 1)).toBe(11);
  });

  test("accepts only entries after the target", () => {
    if (!false) {
      return;
    }

    // @ts-expect-error Only the first argument is the target.
    composer.compose({}, {});
    // @ts-expect-error The target is required.
    composer.compose();
  });

  test("supports functions as target", () => {
    function baseFunction(this: unknown, repeat: number) {
      if (this != null && hasOwn(this, "str")) {
        return String(this.str).repeat(repeat);
      }

      return "x".repeat(repeat);
    }

    const composed = composer.compose(
      baseFunction,
      composer.value("count", 5),
      composer.methods({
        pow2(value: number) {
          return value * value;
        },
      }),
    );

    expect(composed(3)).toBe("xxx");
    expect(composed.call({ str: "y" }, 2)).toBe("yy");
    expect(composed.count).toBe(5);
    expect(composed.pow2(4)).toBe(16);
    expectTypeOf(composed).parameter(0).toEqualTypeOf<number>();
  });
});
