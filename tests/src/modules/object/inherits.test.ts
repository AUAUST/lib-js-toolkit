import { describe, expect, expectTypeOf, test } from "vitest";

import { inherits } from "@auaust/toolkit/object";

import { primitiveValues } from "#tests/fixtures/values.ts";

class Animal {
  legs = 4;
}

class Dog extends Animal {}

describe("inherits", () => {
  test("finds the prototype anywhere on the chain", () => {
    const prototype = { shared: true };
    const child = Object.create(Object.create(prototype));

    expect(inherits(new Dog(), Animal.prototype)).toBe(true);
    expect(inherits(child, prototype)).toBe(true);
    expect(inherits(prototype, prototype)).toBe(false);
    expect(inherits(Object.create(null), Object.prototype)).toBe(false);
  });

  test.for([...primitiveValues])("is false for a primitive: %s", (value) => {
    expect(inherits(value, Object.prototype)).toBe(false);
  });

  test("refuses a class in place of its prototype", () => {
    abstract class Shape {
      abstract sides: number;
    }

    // @ts-expect-error -- the class is not the prototype its instances have
    expect(inherits(new Dog(), Animal)).toBe(false);
    // @ts-expect-error -- nor is an abstract one
    expect(inherits({}, Shape)).toBe(false);
    expect(inherits(Dog, Function.prototype)).toBe(true);
  });

  test("ignores Symbol.hasInstance", () => {
    class Anything {
      value = 1;

      static [Symbol.hasInstance](_candidate: unknown) {
        return true;
      }
    }

    expect({} instanceof Anything).toBe(true);
    expect(inherits({}, Anything.prototype)).toBe(false);
  });

  test("narrows on both branches", () => {
    const candidate = new Dog() as string | Dog;

    if (inherits(candidate, Animal.prototype)) {
      expectTypeOf(candidate).toEqualTypeOf<Dog>();
    } else {
      expectTypeOf(candidate).toEqualTypeOf<string>();
    }

    const unknownCandidate: unknown = new Dog();

    if (inherits(unknownCandidate, Animal.prototype)) {
      expectTypeOf(unknownCandidate).toEqualTypeOf<Animal>();
    } else {
      expectTypeOf(unknownCandidate).toBeUnknown();
    }
  });

  test("keeps the type of a lookalike that does not inherit", () => {
    const copy: Animal = { ...new Animal() };

    if (inherits(copy, Animal.prototype)) {
      expect.unreachable();
    }

    expectTypeOf(copy).toEqualTypeOf<Animal>();
    expect(copy.legs).toBe(4);
  });
});
