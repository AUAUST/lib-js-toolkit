import { mkdir, mkdtemp, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");

/**
 * Writes `files`, by path, in a new temporary directory sharing the repository's
 * installed packages, returning the directory.
 */
export async function createProject(
  files: Readonly<Record<string, string>>,
): Promise<string> {
  const directory = await mkdtemp(join(tmpdir(), "toolkit-"));

  await symlink(join(root, "node_modules"), join(directory, "node_modules"));

  for (const [file, content] of Object.entries(files)) {
    const path = join(directory, file);

    await mkdir(dirname(path), { recursive: true });

    await writeFile(path, content);
  }

  return directory;
}
