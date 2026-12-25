import { vi } from "vitest";

/**
 * Evaluates the modules `load` imports afresh while `owner` lacks `key`, then
 * restores the property; the returned module keeps what it resolved without it.
 */
export async function importWithout<Module>(
  owner: object,
  key: PropertyKey,
  load: () => Promise<Module>,
): Promise<Module> {
  const descriptor = Reflect.getOwnPropertyDescriptor(owner, key);

  vi.resetModules();

  Reflect.deleteProperty(owner, key);

  try {
    return await load();
  } finally {
    if (descriptor) {
      Reflect.defineProperty(owner, key, descriptor);
    }

    vi.resetModules();
  }
}
