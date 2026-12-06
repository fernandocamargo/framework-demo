import { OpenFeature } from "@openfeature/web-sdk";
import { waitFor } from "@testing-library/react";

import { people } from "@/clients/dummyjson/auth";
import type { Profile } from "@/services/auth/types";
import { queries } from "framework";

import { options, subscribe } from "./context";
import { ready, unsubscribe } from "./index";

unsubscribe();

export const reset = () => {
  queries.clear();
  vi.restoreAllMocks();
};

afterEach(reset);

test("the compiler identifies the exact shared profile operation", () => {
  expect(options.queryKey).toEqual([
    "framework",
    "read",
    "operation",
    "services/auth/index.ts",
    "profile",
    [],
  ]);
});

test("sign-in, sign-out and restoration each set context once, and another read sets nothing", async () => {
  await ready;
  const context = vi.spyOn(OpenFeature, "setContext");

  const read = vi
    .fn<() => Promise<null | Profile>>()
    .mockResolvedValueOnce(people[0] ?? null)
    .mockResolvedValueOnce(null)
    .mockResolvedValueOnce(people[2] ?? null);

  const stop = subscribe();

  try {
    await queries.fetchQuery({ queryFn: read, queryKey: options.queryKey });
    await waitFor(() => expect(OpenFeature.getContext().role).toBe("admin"));
    expect(context).toHaveBeenCalledExactlyOnceWith({
      role: "admin",
      targetingKey: "1",
    });

    await queries.fetchQuery({ queryFn: read, queryKey: options.queryKey });
    await waitFor(() => expect(OpenFeature.getContext().role).toBe("guest"));
    expect(context).toHaveBeenCalledTimes(2);
    expect(context).toHaveBeenLastCalledWith({
      role: "guest",
      targetingKey: "guest",
    });

    await queries.fetchQuery({
      meta: { openFeatureContext: true },
      queryFn: () => people[2],
      queryKey: ["unrelated"],
    });
    expect(context).toHaveBeenCalledTimes(2);

    await queries.fetchQuery({ queryFn: read, queryKey: options.queryKey });
    await waitFor(() => expect(OpenFeature.getContext().role).toBe("user"));
    expect(context).toHaveBeenCalledTimes(3);
  } finally {
    stop();
  }
});

test("lazy initialization sets an already restored session context once without fetching", async () => {
  await ready;
  queries.setQueryData(options.queryKey, people[2]);
  const context = vi.spyOn(OpenFeature, "setContext");
  const stop = subscribe();

  try {
    await waitFor(() => expect(OpenFeature.getContext().role).toBe("user"));
    expect(context).toHaveBeenCalledExactlyOnceWith({
      role: "user",
      targetingKey: "3",
    });
    expect(queries.isFetching()).toBe(0);
  } finally {
    stop();
  }
});

test("equal identity and role skip context updates, and a role change updates once", async () => {
  await ready;
  const context = vi.spyOn(OpenFeature, "setContext");
  const person = people[0];
  const stop = subscribe();

  try {
    queries.setQueryData(options.queryKey, person);
    await waitFor(() => expect(context).toHaveBeenCalledTimes(1));

    queries.setQueryData(options.queryKey, { ...person });
    queries.setQueryData(options.queryKey, { ...person, firstName: "Changed" });
    expect(context).toHaveBeenCalledTimes(1);

    queries.setQueryData(options.queryKey, { ...person, role: "moderator" });
    await waitFor(() => expect(context).toHaveBeenCalledTimes(2));
    expect(context).toHaveBeenLastCalledWith({
      role: "moderator",
      targetingKey: "1",
    });

    queries.setQueryData(options.queryKey, { ...people[1], role: "moderator" });
    await waitFor(() => expect(context).toHaveBeenCalledTimes(3));
    expect(context).toHaveBeenLastCalledWith({
      role: "moderator",
      targetingKey: "2",
    });
  } finally {
    stop();
  }
});

test("flags observe the shared operation without requesting or refreshing the profile", async () => {
  await ready;

  const read = vi
    .fn<() => Promise<null | Profile>>()
    .mockResolvedValue(people[0]);

  const query = { queryFn: read, queryKey: options.queryKey };
  queries.getQueryCache().build(queries, query);
  const stop = subscribe();

  try {
    await queries.invalidateQueries({
      exact: true,
      queryKey: options.queryKey,
    });
    expect(read).not.toHaveBeenCalled();

    await queries.fetchQuery(query);
    expect(read).toHaveBeenCalledTimes(1);

    await queries.invalidateQueries({
      exact: true,
      queryKey: options.queryKey,
    });
    expect(read).toHaveBeenCalledTimes(1);
    expect(queries.isFetching()).toBe(0);
  } finally {
    stop();
  }
});

test("a failed refresh retains the last successful context", async () => {
  await ready;
  queries.setQueryData(options.queryKey, people[0]);
  const context = vi.spyOn(OpenFeature, "setContext");
  const stop = subscribe();

  try {
    const failure = new Error("Profile unavailable");
    await expect(
      queries.fetchQuery({
        meta: { frameworkOperation: true },
        queryFn: () => Promise.reject(failure),
        queryKey: options.queryKey,
        retry: false,
      }),
    ).rejects.toBe(failure);
    expect(context).toHaveBeenCalledExactlyOnceWith({
      role: "admin",
      targetingKey: "1",
    });
  } finally {
    stop();
  }
});

test("the same subscription follows sign-out and restoration after query cache clears", async () => {
  await ready;
  const context = vi.spyOn(OpenFeature, "setContext");

  const read = vi
    .fn<() => Promise<null | Profile>>()
    .mockResolvedValueOnce(people[0] ?? null)
    .mockResolvedValueOnce(null)
    .mockResolvedValueOnce(people[2] ?? null);

  const stop = subscribe();

  try {
    await queries.fetchQuery({ queryFn: read, queryKey: options.queryKey });
    await waitFor(() => expect(OpenFeature.getContext().role).toBe("admin"));
    expect(context).toHaveBeenCalledTimes(1);

    queries.clear();
    await queries.fetchQuery({
      meta: { openFeatureContext: true },
      queryFn: () => people[0],
      queryKey: ["unrelated"],
    });
    expect(context).toHaveBeenCalledTimes(1);

    await queries.fetchQuery({ queryFn: read, queryKey: options.queryKey });
    await waitFor(() => expect(OpenFeature.getContext().role).toBe("guest"));
    expect(context).toHaveBeenCalledTimes(2);
    expect(context).toHaveBeenLastCalledWith({
      role: "guest",
      targetingKey: "guest",
    });

    queries.clear();
    await queries.fetchQuery({ queryFn: read, queryKey: options.queryKey });
    await waitFor(() => expect(OpenFeature.getContext().role).toBe("user"));
    expect(context).toHaveBeenCalledTimes(3);
    expect(context).toHaveBeenLastCalledWith({
      role: "user",
      targetingKey: "3",
    });
  } finally {
    stop();
  }

  queries.clear();
  queries.setQueryData(options.queryKey, people[0]);
  expect(context).toHaveBeenCalledTimes(3);
});
