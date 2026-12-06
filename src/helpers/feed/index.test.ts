import { experimental_streamedQuery, QueryClient } from "@tanstack/react-query";
import type { QueryFunctionContext } from "@tanstack/react-query";
import { Observable } from "rxjs";
import type { Subscriber } from "rxjs";
import { expect, test, vi } from "vitest";

import { iterate } from "./index";

export const produce = (close: () => void, subscriber: Subscriber<number>) => {
  subscriber.next(1);
  subscriber.next(2);
  subscriber.next(3);

  return close;
};

export async function verifyTeardown() {
  const close = vi.fn<() => void>();

  const open = vi.fn<(subscriber: Subscriber<number>) => () => void>(
    produce.bind(undefined, close),
  );

  const controller = new AbortController();
  const iterator = iterate(new Observable(open), controller.signal);

  expect(open).not.toHaveBeenCalled();
  expect(await iterator.next()).toEqual({ done: false, value: 1 });
  controller.abort();
  expect(close).toHaveBeenCalledTimes(1);
  controller.abort();
  expect(await iterator.next()).toEqual({ done: false, value: 2 });
  expect(await iterator.next()).toEqual({ done: false, value: 3 });
  expect(await iterator.next()).toEqual({ done: true, value: undefined });
  expect(open).toHaveBeenCalledTimes(1);
  expect(close).toHaveBeenCalledTimes(1);
}

export async function verifyPreabort() {
  const close = vi.fn<() => void>();

  const open = vi.fn<(subscriber: Subscriber<number>) => () => void>(
    produce.bind(undefined, close),
  );

  const controller = new AbortController();
  const iterator = iterate(new Observable(open), controller.signal);
  controller.abort();

  await expect(iterator.next()).rejects.toMatchObject({ name: "AbortError" });
  expect(open).not.toHaveBeenCalled();
  expect(close).not.toHaveBeenCalled();
}

export const read = (
  source: Observable<number>,
  { signal }: QueryFunctionContext,
) => iterate(source, signal);

export const reduce = (
  client: QueryClient,
  values: number[],
  value: number,
) => {
  void client.cancelQueries({ queryKey: ["feed"] }, { revert: false });

  return [...values, value];
};

export async function verifyCache() {
  const client = new QueryClient();
  const close = vi.fn<() => void>();

  const open = vi.fn<(subscriber: Subscriber<number>) => () => void>(
    produce.bind(undefined, close),
  );

  const source = new Observable(open);

  const collect = vi.fn<(values: number[], value: number) => number[]>(
    reduce.bind(undefined, client),
  );

  try {
    const request = client.fetchQuery({
      queryFn: experimental_streamedQuery<number>({
        initialValue: [],
        reducer: collect,
        streamFn: read.bind(undefined, source),
      }),
      queryKey: ["feed"],
    });

    await expect(request).rejects.toMatchObject({ revert: false });
    await vi.waitFor(expectClosed.bind(undefined, close));
    expect(collect).toHaveBeenCalledExactlyOnceWith([], 1);
    expect(client.getQueryData(["feed"])).toEqual([1]);
    expect(open).toHaveBeenCalledTimes(1);
  } finally {
    client.clear();
  }
}

export const expectClosed = (close: () => void) =>
  expect(close).toHaveBeenCalledTimes(1);

test(
  "abort tears down the producer once and leaves queued values readable",
  verifyTeardown,
);

test(
  "abort before the first pull rejects without opening a producer",
  verifyPreabort,
);

test(
  "streamed query excludes values queued at abort from its cache",
  verifyCache,
);
