import type { Entry } from "@/store/slices/lab/types";

export const append =
  () =>
  (current: Entry[]) =>
  (entry: Entry): Entry[] =>
    [entry, ...current].slice(0, 40);
