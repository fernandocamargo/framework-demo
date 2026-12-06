import { expect, test, vi } from "vitest";

import { sleep } from "./storage";

export async function verifyCompletion() {
  vi.useFakeTimers();
  const controller = new AbortController();
  const listen = vi.spyOn(controller.signal, "addEventListener");

  try {
    const waiting = sleep(100, controller.signal);
    const settled = vi.fn<() => void>();
    void waiting.then(settled);
    await vi.advanceTimersByTimeAsync(99);
    expect(settled).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    await expect(waiting).resolves.toBeUndefined();
    const options = listen.mock.calls[0]?.[2];

    if (!options || options === true)
      throw new Error("Expected listener options.");

    expect(options.signal?.aborted).toBe(true);
    expect(settled).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    listen.mockRestore();
    vi.useRealTimers();
  }
}

export async function verifyAbort(before: boolean) {
  vi.useFakeTimers();
  const controller = new AbortController();
  const reason = new Error("Stopped waiting.");

  try {
    if (before) controller.abort(reason);

    const waiting = sleep(100, controller.signal);

    if (!before) controller.abort(reason);

    await expect(waiting).rejects.toBe(reason);
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    vi.useRealTimers();
  }
}

export async function verifyWithoutSignal() {
  vi.useFakeTimers();

  try {
    const waiting = sleep(100);
    await vi.advanceTimersByTimeAsync(100);
    await expect(waiting).resolves.toBeUndefined();
  } finally {
    vi.useRealTimers();
  }
}

test("sleep completes and removes its abort listener", verifyCompletion);

test.each([true, false])(
  "sleep rejects and clears its timer when aborted before waiting: %s",
  verifyAbort,
);

test("sleep accepts no signal", verifyWithoutSignal);
