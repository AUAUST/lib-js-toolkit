import { describe, expect, expectTypeOf, test, vi } from "vitest";

import { pipeAsync } from "@auaust/toolkit";
import { PipelineError } from "@auaust/toolkit/errors";
import { callable } from "@auaust/toolkit/protocol";

const add = async (x: number) => {
  await Promise.resolve();

  return x + 2;
};

const multiply = async (x: number) => {
  await Promise.resolve();

  return x * 3;
};

describe("pipeAsync", () => {
  test("composes functions from left to right", async () => {
    const subtract = async (x: number) => {
      await Promise.resolve();

      return x - 5;
    };

    const pipedFunction = pipeAsync(add, multiply, subtract);

    return pipedFunction(4).then((result) => {
      // ((4 + 2) * 3) - 5 = 13
      expect(result).toBe(13);
    });
  });

  test("maintains the context of 'this' when using methods", async () => {
    const object = {
      factor: 2,
      async add(this: { factor: number }, x: number) {
        await Promise.resolve();

        return x + this.factor;
      },
      async multiply(this: { factor: number }, x: number) {
        await Promise.resolve();

        return x * this.factor;
      },
    };

    const pipedFunction = pipeAsync(object.add, object.multiply);

    return pipedFunction.call(object, 3).then((result) => {
      // (3 + 2) * 2 = 10
      expect(result).toBe(10);
    });
  });

  test("can conditionally apply functions", async () => {
    const pipedFunction = pipeAsync(
      [
        true,
        async (x: number) => {
          await Promise.resolve();

          return x + 10;
        },
      ],
      [
        false,
        async (x: number) => {
          await Promise.resolve();

          return x * 2;
        },
      ],
    );

    return pipedFunction(5).then((result) => {
      // 5 + 10 = 15
      expect(result).toBe(15);
    });
  });

  test("works with synchronous functions in the pipeline", async () => {
    const addSync = (x: number) => x + 2;

    const subtract = (x: number) => x - 5;
    const pipedFunction = pipeAsync(addSync, multiply, subtract);

    return pipedFunction(4).then((result) => {
      // ((4 + 2) * 3) - 5 = 13
      expect(result).toBe(13);
    });
  });

  test("works with functional conditions", async () => {
    const isEven = (x: number) => x % 2 === 0;

    const pipedFunction = pipeAsync(
      [
        isEven,
        async (x: number) => {
          await Promise.resolve();

          return x + 100;
        },
      ],
      [
        (x: number) => !isEven(x),
        async (x: number) => {
          await Promise.resolve();

          return x - 100;
        },
      ],
    );

    return pipedFunction(4).then((result) => {
      // 4 is even, so 4 + 100 = 104
      expect(result).toBe(104);
    });
  });

  test("handles errors in the pipeline", async () => {
    const throwError = async (ignored: number) => {
      await Promise.resolve();

      throw new Error("Test error");
    };

    const pipedFunction = pipeAsync(add, throwError, multiply);

    await expect(pipedFunction(4)).rejects.toSatisfy((error) => {
      return (
        error instanceof PipelineError &&
        error.message.includes("Test error") &&
        error.fn === throwError &&
        error.input === 6
      );
    });
  });

  test("resolves callable steps and conditions once", async () => {
    const callback = {
      factor: 2,
      [callable](value: number) {
        return value * this.factor;
      },
    };

    const condition = {
      minimum: 3,
      [callable](value: number) {
        return value >= this.minimum;
      },
    };

    const wrapped = pipeAsync([condition, callback], (value) => `${value}!`);

    callback[callable] = () => 99;

    condition[callable] = () => false;

    const result = await wrapped(4);

    expectTypeOf(result).toEqualTypeOf<string>();
    expect(result).toBe("8!");
    expect(await wrapped(2)).toBe("2!");
  });

  test("reports the original callable step in pipeline errors", async () => {
    const cause = new Error("failure");

    const callback = {
      [callable](_value: number): number {
        throw cause;
      },
    };

    const wrapped = pipeAsync(callback);

    try {
      await wrapped(4);

      throw new Error("Expected a pipeline failure");
    } catch (error) {
      expect(error).toBeInstanceOf(PipelineError);

      expect(error).toMatchObject({
        fn: callback,
        cause,
        step: 0,
        input: 4,
      });
    }
  });

  test("awaits callable steps and forwards an explicit receiver", async () => {
    const context = {
      factor: 3,
    };

    const wrapped = pipeAsync(
      {
        async [callable](this: typeof context, value: number) {
          await Promise.resolve();

          return this.factor * value;
        },
      },
      (value) => `${value}!`,
    );

    const result = await wrapped.call(context, 4);

    expectTypeOf(result).toEqualTypeOf<string>();
    expect(result).toBe("12!");
  });

  test("wraps condition errors in a PipelineError naming the condition", async () => {
    const cause = new Error("failure");
    const receiver = { factor: 2 };
    const callback = vi.fn((value: number) => value);

    const condition = {
      [callable](_value: number): boolean {
        throw cause;
      },
    };

    const wrapped = pipeAsync(
      (value: number) => {
        return value + 1;
      },
      [condition, callback],
    );

    const error: unknown = await wrapped
      .call(receiver, 4)
      .catch((thrown: unknown) => thrown);

    expect(error).toBeInstanceOf(PipelineError);

    expect(error).toMatchObject({
      fn: condition,
      cause,
      step: 1,
      input: 5,
      thisValue: receiver,
    });

    expect(callback).not.toHaveBeenCalled();
  });

  test("ignores own call and apply properties of entries", async () => {
    const hijack = () => -1;
    const double = Object.assign(async (x: number) => x * 2, { call: hijack });
    const isPositive = Object.assign((x: number) => x > 0, { call: hijack });

    await expect(pipeAsync([isPositive, double])(3)).resolves.toBe(6);
  });
});
