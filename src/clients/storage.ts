export const finish = (cleanup: AbortController, resolve: () => void) => {
  cleanup.abort();
  resolve();
};

export const abort = (
  timer: ReturnType<typeof setTimeout>,
  signal: AbortSignal | undefined,
  reject: (cause: unknown) => void,
) => {
  clearTimeout(timer);
  reject(signal?.reason);
};

export const wait = (
  milliseconds: number,
  signal: AbortSignal | undefined,
  resolve: () => void,
  reject: (cause: unknown) => void,
) => {
  if (signal?.aborted) {
    reject(signal.reason);

    return;
  }

  const cleanup = new AbortController();

  const timer = setTimeout(
    finish.bind(undefined, cleanup, resolve),
    milliseconds,
  );

  signal?.addEventListener(
    "abort",
    abort.bind(undefined, timer, signal, reject),
    {
      once: true,
      signal: cleanup.signal,
    },
  );
};

/** Waits, unless the signal aborts first: then it rejects with the signal's reason. */
export const sleep = (milliseconds: number, signal?: AbortSignal) =>
  new Promise<void>(wait.bind(undefined, milliseconds, signal));
