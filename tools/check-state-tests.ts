import {
  layerOf,
  listComponentFolders,
} from "@everything-dies/death-by-a-thousand-cuts/folders";
import { statSync } from "node:fs";
import path from "node:path";

export const hasTest = (base: string) =>
  [`${base}.test.ts`, `${base}.test.tsx`].some((file) =>
    statSync(file, { throwIfNoEntry: false })?.isFile(),
  );

export const missingStateTests = (root: string) =>
  listComponentFolders(root).flatMap((folder) => {
    const { callable, file } = layerOf(root, folder, "state");

    if (!callable || !file) return [];

    const layer = path.parse(file);

    const candidates = [
      path.join(folder, "state"),
      path.join(layer.dir, layer.name),
    ];

    return candidates.some(hasTest) ? [] : [file];
  });

if (import.meta.main) {
  const project = path.resolve(import.meta.dirname, "..");
  const missing = missingStateTests(path.join(project, "src"));

  for (const file of missing)
    process.stderr.write(
      `${path.relative(project, file)}: add a colocated state.test.ts(x) or state/index.test.ts(x) that exercises the actor.\n`,
    );

  if (missing.length) process.exitCode = 1;
}
