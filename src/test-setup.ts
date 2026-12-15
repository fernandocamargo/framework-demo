import { setupSession } from "@everything-dies/death-by-a-thousand-cuts/testing/setup";

import type { Slice } from "framework/session";

export const loadSlice = ([file, slice]: [string, Slice]) =>
  [file, () => Promise.resolve(slice)] as const;

setupSession(
  Object.fromEntries(
    Object.entries(
      import.meta.glob<Slice>("/src/store/slices/**/index.ts", {
        eager: true,
        import: "frameworkSlice",
      }),
    ).map(loadSlice),
  ),
);
