/**
 * Key of the method that makes an object callable by toolkit's helpers. Registered
 * globally, so every copy of toolkit shares it.
 */
export const callable: unique symbol = Symbol.for("Protocol.callable");

/**
 * Key of the method returning how many items an object holds, read by `count`.
 * Registered globally, so every copy of toolkit shares it.
 */
export const countable: unique symbol = Symbol.for("Protocol.countable");

/**
 * Key stating whether an object is empty, read by `empty` before any count.
 * Registered globally, so every copy of toolkit shares it.
 */
export const emptiable: unique symbol = Symbol.for("Protocol.emptiable");
