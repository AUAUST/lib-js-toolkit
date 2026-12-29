import { callable } from "@auaust/toolkit/protocol";

export function createPair() {
  return {
    a: 1,
    b: 2,
  };
}

export function createTriple() {
  return {
    ...createPair(),
    c: 3,
  };
}

export function createKeyMapper() {
  function rename(this: { key: "renamed" }, _key: "entry", _value: number) {
    return this.key;
  }

  return {
    key: "renamed" as const,
    [callable]: rename,
  };
}

export function createValueTransformer() {
  function transform(
    this: { factor: number },
    value: number,
    key: "entry",
    sourceKey: "entry",
  ) {
    return `${value * this.factor}:${key}:${sourceKey}`;
  }

  return {
    factor: 2,
    [callable]: transform,
  };
}

/**
 * Lists objects, each with a label, whose every read, conversion hook or
 * proxy trap throws.
 */
export function createHostileObjects(): [label: string, input: object][] {
  function fail(): never {
    throw new RangeError("hostile");
  }

  const { proxy: revoked, revoke } = Proxy.revocable({}, {});

  revoke();

  return [
    [
      "accessors",
      {
        get message() {
          return fail();
        },
        get toString() {
          return fail();
        },
        get [Symbol.toStringTag]() {
          return fail();
        },
      },
    ],
    [
      "conversion hook",
      {
        toString: fail,
      },
    ],
    [
      "hook returning an object",
      {
        [Symbol.toPrimitive]: () => ({}),
      },
    ],
    ["null prototype", Object.create(null)],
    ["proxy traps", new Proxy({}, { get: fail, getPrototypeOf: fail })],
    ["revoked proxy", revoked],
  ];
}
