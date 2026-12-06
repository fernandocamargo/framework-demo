import { QueryClientProvider, useSuspenseQuery } from "@tanstack/react-query";
import { act, cleanup, render, waitFor } from "@testing-library/react";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { afterEach, expect, test, vi } from "vitest";

import {
  callbacks,
  failures,
  toasts as failuresQueue,
  report,
  toError,
} from "#framework/runtime/errors";
import type { Failure } from "#framework/runtime/errors";
import { queries } from "#framework/runtime/queries";

export const clear = () => {
  cleanup();
  failuresQueue.clear();
  queries.clear();
  load.mockReset();
};

export const fail = () => Promise.reject(new Error("Offline"));

export const expectFailure = (message: string) =>
  expect(failuresQueue.visibleToasts.some(has.bind(undefined, message))).toBe(
    true,
  );

export const has = (message: string, { content }: { content: Error }) =>
  content.message === message;

export const throwError = () => {
  throw new Error("Render failed");
};

export const Failing = throwError;

export async function verifyCallbacks() {
  render(
    <ErrorBoundary fallback={<p>Recovered</p>}>
      <Failing />
    </ErrorBoundary>,
    { onCaughtError: callbacks.onCaughtError },
  );
  expectFailure("Render failed");
  callbacks.onUncaughtError("Uncaught");
  expectFailure("Uncaught");
  expect(toError("plain").message).toBe("plain");
  const thrown = { reason: "Route refused" };
  expect(toError(thrown).message).toBe("An object was thrown");
  expect(toError(thrown).cause).toBe(thrown);
  const error = new Error("same");
  expect(toError(error)).toBe(error);
}

export const load = vi.fn<() => Promise<string>>();

export function Read() {
  const { data } = useSuspenseQuery({
    queryFn: load,
    queryKey: ["error-routing"],
    retry: false,
  });

  return <p>{data}</p>;
}

export const show = async () =>
  render(
    <QueryClientProvider client={queries}>
      <ErrorBoundary fallback={<p>Read unavailable</p>}>
        <Suspense fallback={<p>Reading</p>}>
          <Read />
        </Suspense>
      </ErrorBoundary>
    </QueryClientProvider>,
    { onCaughtError: callbacks.onCaughtError },
  );

export const expectOnce = () =>
  expect(failuresQueue.visibleToasts).toHaveLength(1);

export async function verifyFirstRead() {
  const failure = new Error("Reviews unavailable.");
  load.mockRejectedValue(failure);
  const shown = await act(show);

  await shown.findByText("Read unavailable");
  expectOnce();
  expect(failuresQueue.visibleToasts[0]?.content).toBe(failure);
}

export async function verifyBackgroundRead() {
  const failure = new Error("Reviews unavailable.");
  load.mockResolvedValueOnce("Existing reviews").mockRejectedValue(failure);
  const shown = await act(show);

  await shown.findByText("Existing reviews");
  expect(failuresQueue.visibleToasts).toHaveLength(0);
  await act(
    queries.refetchQueries.bind(queries, {
      exact: true,
      queryKey: ["error-routing"],
    }),
  );
  await waitFor(expectOnce);
  expect(shown.queryByText("Read unavailable")).toBeNull();
  expect(shown.getByText("Existing reviews")).toBeDefined();
  expect(failuresQueue.visibleToasts[0]?.content).toBe(failure);
}

export async function verifyMutation() {
  const mutation = queries
    .getMutationCache()
    .build(queries, { mutationFn: fail });

  await expect(mutation.execute(undefined)).rejects.toThrow("Offline");
  expectOnce();
  expectFailure("Offline");
}

afterEach(clear);

test(
  "React callbacks preserve the error layer and queue caught and uncaught errors",
  verifyCallbacks,
);

test(
  "a failed first read reports once through its error layer",
  verifyFirstRead,
);

test(
  "a failed background read reports once and preserves its data",
  verifyBackgroundRead,
);

test("a failed mutation reports once without an error layer", verifyMutation);

export function verifyEmitter() {
  const receive = vi.fn<(event: Failure) => void>();
  const failure = new Error("One failure");
  failures.addEventListener("failure", receive);

  try {
    report(failure);
    callbacks.onCaughtError(failure, { componentStack: "Component" });
    expect(receive).toHaveBeenCalledTimes(1);
    const [event] = receive.mock.calls[0] ?? [];
    expect(event).toBeInstanceOf(CustomEvent);
    expect(event?.detail).toMatchObject({
      error: failure,
      handled: true,
      surface: "render",
    });
    expect(event?.detail.snapshot()).toEqual({});
    expect(Object.keys(failure)).toEqual([]);
    expect(toastsFor(failure)).toBe(true);
  } finally {
    failures.removeEventListener("failure", receive);
  }
}

export const toastsFor = (error: Error) =>
  failuresQueue.visibleToasts.some(hasError.bind(undefined, error));

export const hasError = (error: Error, { content }: { content: Error }) =>
  content === error;

test(
  "the platform emitter preserves identity and delivers each error once",
  verifyEmitter,
);
