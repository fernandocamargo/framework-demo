import { fromEvent, takeUntil } from "rxjs";
import type { Observable } from "rxjs";

export const finish = (controller: ReadableStreamDefaultController<unknown>) =>
  controller.close();

export const reject = (
  controller: ReadableStreamDefaultController<unknown>,
  cause: unknown,
) => controller.error(cause);

export const subscribe = <Value>(
  source: Observable<Value>,
  signal: AbortSignal,
  controller: ReadableStreamDefaultController<Value>,
) => {
  source.pipe(takeUntil(fromEvent(signal, "abort"))).subscribe({
    complete: finish.bind(undefined, controller),
    error: reject.bind(undefined, controller),
    next: controller.enqueue.bind(controller),
  });
};

/** The platform queues incoming values. RxJS closes the producer on query cancellation. */
export async function* iterate<Value>(
  source: Observable<Value>,
  parent: AbortSignal,
): AsyncGenerator<Value> {
  const lifetime = new AbortController();
  const signal = AbortSignal.any([parent, lifetime.signal]);
  signal.throwIfAborted();

  const stream = new ReadableStream<Value>({
    start: subscribe.bind(undefined, source, signal),
  });

  const reader = stream.getReader();

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) return;

      yield value;
    }
  } finally {
    lifetime.abort();
    reader.releaseLock();
  }
}
