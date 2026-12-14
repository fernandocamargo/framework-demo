import type {
  Context,
  FolderCount,
} from "@/components/app/components/lab/components/panel/components/renders/types";
import type { RenderCommitBatch } from "framework";

export const shortFolder = (folder: string) =>
  folder
    .replace(/^components\/app\/routes\//u, "")
    .replace(/^components\/app\/components\//u, "")
    .replace(/^components\//u, "")
    .replaceAll("/components/", "/")
    .replaceAll("/routes/", "/");

export const mergeBatch = (
  current: Context,
  batch: RenderCommitBatch,
): Context => {
  if (!batch.folders.length) return current;

  const mounted = new Set(batch.mounted);
  const entries = new Map(Object.entries(current.folders));
  let sequence = current.sequence;

  for (const folder of batch.folders) {
    sequence += 1;
    const previous = entries.get(folder);

    entries.set(folder, {
      count: (previous?.count ?? 0) + 1,
      folder,
      lastOrder: sequence,
      mounted: previous?.mounted || mounted.has(folder),
    });
  }

  return {
    commits: current.commits + 1,
    folders: Object.fromEntries(entries),
    sequence,
  };
};

export const compareEntry = (left: FolderCount, right: FolderCount) =>
  right.lastOrder - left.lastOrder ||
  right.count - left.count ||
  left.folder.localeCompare(right.folder);

export const listEntries = (folders: Readonly<Record<string, FolderCount>>) =>
  Object.values(folders).sort(compareEntry);

export const isEmpty = (entries: readonly FolderCount[]) =>
  entries.length === 0;
