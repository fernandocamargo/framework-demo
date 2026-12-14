import type { RenderCommitBatch } from "framework";

export type FolderCount = {
  readonly count: number;
  readonly folder: string;
  readonly lastOrder: number;
  readonly mounted: boolean;
};

export type Context = {
  readonly commits: number;
  readonly folders: Readonly<Record<string, FolderCount>>;
  readonly sequence: number;
};

export type Events = {
  record: { batch: RenderCommitBatch };
  reset: object;
  toggle: object;
};

export type RecordEvent = {
  readonly batch: RenderCommitBatch;
  readonly type: "record";
};

export type Event =
  | RecordEvent
  | { readonly type: "reset" }
  | { readonly type: "toggle" };
