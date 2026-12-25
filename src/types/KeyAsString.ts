/**
 * The string and number keys of `T`, as strings; symbols are left out.
 */
export type KeyAsString<T> = `${Extract<keyof T, string | number>}`;
