import { clearPendingFailures } from "#framework/runtime/errors";
import type { Slice } from "#framework/runtime/session";

export const slices = import.meta.glob<Slice>("/src/store/slices/**/index.ts", {
  import: "frameworkSlice",
});

export const load = (loader: () => Promise<Slice>) => loader();

export const prepare = async () => {
  const { combineSlices } = await import("@reduxjs/toolkit");

  const { configure, restoreSession } =
    await import("#framework/runtime/session");

  const loaded = await Promise.all(Object.values(slices).map(load));

  configure(combineSlices(...loaded));
  await restoreSession();
};

beforeAll(prepare);

afterEach(clearPendingFailures);
