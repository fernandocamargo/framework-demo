import { QueryObserver } from "@tanstack/react-query";
import { store } from "framework-typescript-plugin/runtime/session.ts";

import { read } from "@/store/slices/lab/helpers/session";
import initialize from "@/store/slices/lab/settings";
import { queries } from "framework";
import { make } from "framework/testing";

import "./helpers/activity";
import { forget } from "./index";

export const reset = () => {
  queries.clear();
  store.dispatch({
    payload: initialize(),
    type: "lab/settings/set",
  });
  store.dispatch({ payload: [], type: "lab/entries/set" });
};

beforeEach(reset);

afterEach(reset);

test("forget uses Query's reset to replace a cached edit with a fresh answer", async () => {
  const queryKey = ["framework", "read", "components/app/routes/products"];
  const queryFn = vi.fn<() => Promise<string>>(async () => "server");
  await queries.fetchQuery({ queryFn, queryKey });

  const observer = new QueryObserver(queries, {
    queryFn,
    queryKey,
    staleTime: Infinity,
  });

  const unsubscribe = observer.subscribe(() => undefined);
  queries.setQueryData(queryKey, "local edit");

  try {
    await make(forget, {})();
    expect(queries.getQueryData(queryKey)).toBe("server");
    expect(queryFn).toHaveBeenCalledTimes(2);
    expect(read().entries.some((entry) => entry.kind === "read")).toBe(true);
  } finally {
    unsubscribe();
  }
});

test("cache subscriptions record read, invalidation, and mutation results without their payloads", async () => {
  const queryKey = ["framework", "read", "products"];
  queries.setQueryData(queryKey, "private answer");
  await queries.invalidateQueries({ queryKey });

  const mutation = queries.getMutationCache().build(queries, {
    mutationFn: async (_password: string) => "private result",
  });

  await mutation.execute("secret password");
  expect(read().entries.map((entry) => entry.kind)).toEqual(
    expect.arrayContaining(["read", "stale", "write"]),
  );
  expect(JSON.stringify(read().entries)).not.toContain("secret password");
  expect(JSON.stringify(read().entries)).not.toContain("private");
});

export const fail = () => Promise.reject(new Error("Read failed"));

export async function verifyOperationLabel() {
  const queryKey = [
    "framework",
    "read",
    "operation",
    "services/auth/index.ts",
    "profile",
    [{ token: "secret input" }],
  ];

  const text = "services/auth/index.ts#profile";
  queries.setQueryData(queryKey, "private answer");
  await queries.invalidateQueries({ queryKey });
  await expect(
    queries.fetchQuery({ queryFn: fail, queryKey, retry: false }),
  ).rejects.toThrow("Read failed");

  expect(read().entries).toEqual([
    expect.objectContaining({ kind: "failed", text }),
    expect.objectContaining({ kind: "stale", text }),
    expect.objectContaining({ kind: "read", text }),
  ]);
}

test(
  "operation activity names its service and operation without inputs or results",
  verifyOperationLabel,
);
