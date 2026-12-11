import type { Query } from "@tanstack/query-core";

import { queries } from "./queries";
import type { IdleState, SnapshotRouter as Router } from "./types.ts";

export const isPending = ({ state }: { state: string }) => state !== "idle";

export const blocksIdle = ({ meta, state: { data } }: Query) =>
  meta?.frameworkLive !== true || data === undefined;

/** Whether tracked asynchronous work is pending. */
export const isBusy = (router?: Router): boolean =>
  queries.isFetching({ predicate: blocksIdle }) > 0 ||
  queries.isMutating() > 0 ||
  Boolean(
    router &&
    (!router.state.initialized ||
      isPending(router.state.navigation) ||
      Array.from(router.state.fetchers.values()).some(isPending)),
  );

export const nextFrame = () => new Promise<void>(scheduleFrame);

/** The browser's next idle period, when no task is queued; a task where there is none (WebKit). */
export const nextIdlePeriod = () => new Promise<void>(scheduleIdle);

export const wait = async () => {
  await nextFrame();
  await nextFrame();
  await nextIdlePeriod();
};

export const ignore = () => undefined;

export const settleQuiet = (
  state: IdleState,
  token: number,
  router: Router | undefined,
  cleanup: () => void,
  resolve: () => void,
) => {
  if (state.done || state.token !== token || isBusy(router)) return;

  state.done = true;
  cleanup();
  resolve();
};

export const checkIdle = (
  state: IdleState,
  router: Router | undefined,
  cleanup: () => void,
  resolve: () => void,
) => {
  if (state.done) return;

  const busy = isBusy(router);

  if (busy === state.busy) return;

  state.busy = busy;
  state.token += 1;

  if (!busy)
    void wait().then(
      settleQuiet.bind(undefined, state, state.token, router, cleanup, resolve),
    );
};

export const stopAll = (stops: readonly (() => void)[]) => {
  for (const stop of stops) stop();
};

export const startIdle = (router: Router | undefined, resolve: () => void) => {
  const reads = queries.getQueryCache();
  const writes = queries.getMutationCache();
  const state: IdleState = { busy: true, done: false, token: 0 };
  const stops: (() => void)[] = [];
  const cleanup = stopAll.bind(undefined, stops);
  const check = checkIdle.bind(undefined, state, router, cleanup, resolve);

  stops.push(reads.subscribe(check), writes.subscribe(check));

  if (router) stops.push(router.subscribe(check));

  check();
};

/** Each wait owns its library subscriptions until two quiet frames and an idle period pass. */
export const whenIdle = (router?: Router): Promise<void> =>
  new Promise<void>(startIdle.bind(undefined, router));

export const restore = (idle: () => Promise<void>) => {
  if (window.__framework?.idle === idle) window.__framework.idle = whenIdle;
};

/** React owns this binding for the mounted router; the router retains its own state. */
export const subscribe = (router: Router, _receive: () => void) => {
  const idle = whenIdle.bind(undefined, router);
  window.__framework ??= {};
  window.__framework.idle = idle;

  return restore.bind(undefined, idle);
};

if (typeof window !== "undefined") {
  window.__framework ??= {};
  window.__framework.idle = whenIdle;
}

export function scheduleFrame(
  resolve: (value: PromiseLike<void> | void) => void,
) {
  if (typeof requestAnimationFrame !== "undefined")
    requestAnimationFrame(resolveFrame.bind(undefined, resolve));
  else setTimeout(resolve, 16);
}

export function resolveFrame(
  resolve: (value: PromiseLike<void> | void) => void,
) {
  return resolve();
}

/**
 * A busy browser can withhold idle periods indefinitely; the platform's own `timeout` option then
 * runs the callback in the next idle period or after that time, whichever comes first.
 */
export const IDLE_DEADLINE = 1000;

export function scheduleIdle(
  resolve: (value: PromiseLike<void> | void) => void,
) {
  if (typeof requestIdleCallback !== "undefined")
    requestIdleCallback(resolveFrame.bind(undefined, resolve), {
      timeout: IDLE_DEADLINE,
    });
  else setTimeout(resolve, 0);
}
