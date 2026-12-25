import { expect, test, vi } from "vitest";

test("builds its segmenter once, on the first call", async () => {
  const Segmenter = vi.spyOn(Intl, "Segmenter");

  vi.resetModules();

  const { splitChars } = await import("#modules/string/utils/splitChars.ts");

  expect(Segmenter).not.toHaveBeenCalled();

  splitChars("a");
  splitChars("b");

  expect(Segmenter).toHaveBeenCalledOnce();

  Segmenter.mockRestore();
});
