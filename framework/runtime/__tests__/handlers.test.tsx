import { act, renderHook } from "@testing-library/react";
import type { TransitionStartFunction } from "react";
import { firstValueFrom, Subject } from "rxjs";

import { toasts as failures } from "#framework/runtime/errors";
import { start, useHandler } from "#framework/runtime/handlers";

export const useProbe = (operation: () => Promise<void>, charted = false) => {
  const [addOne, adding] = useHandler(operation, charted);
  const [removeOne, removing] = useHandler(operation, charted);

  return {
    handlers: { addOne, removeOne },
    pending: { addOne: adding, removeOne: removing },
  };
};

export async function checkPending() {
  const writing = new Subject<void>();

  const operation = vi
    .fn<() => Promise<void>>()
    .mockReturnValue(firstValueFrom(writing));

  const { result } = renderHook(useProbe.bind(undefined, operation, false));
  expect(result.current.pending).toEqual({ addOne: false, removeOne: false });
  void act(result.current.handlers.addOne);
  expect(result.current.pending).toEqual({ addOne: true, removeOne: false });
  await act(complete.bind(undefined, writing));
  expect(result.current.pending).toEqual({ addOne: false, removeOne: false });
  expect(operation).toHaveBeenCalledOnce();
}

export async function checkFailure() {
  const writing = new Subject<void>();

  const operation = vi
    .fn<() => Promise<void>>()
    .mockReturnValue(firstValueFrom(writing));

  const { result } = renderHook(useProbe.bind(undefined, operation, false));
  void act(result.current.handlers.removeOne);
  expect(result.current.pending.removeOne).toBe(true);
  await act(refuse.bind(undefined, writing));
  expect(result.current.pending.removeOne).toBe(false);
  expect(failures.visibleToasts).toHaveLength(1);
  failures.clear();
}

export function checkFlow() {
  const operation = vi.fn<() => Promise<void>>().mockResolvedValue();
  const { result } = renderHook(useProbe.bind(undefined, operation, true));
  expect(result.current.handlers.addOne).toBe(operation);
  expect(result.current.pending.addOne).toBe(false);
}

test(
  "a transition exposes pending by handler name until its promise settles",
  checkPending,
);

test("a failed handler completes its transition in place", checkFailure);

test("a flow retains its own operation and state flags", checkFlow);

export const complete = (writing: Subject<void>) => {
  writing.next();

  return Promise.resolve();
};

export const refuse = (writing: Subject<void>) => {
  writing.error(new Error("Refused"));

  return Promise.resolve();
};

export function checkSynchronous() {
  const transition = vi.fn<TransitionStartFunction>();
  const handler = vi.fn<(value: number) => number>().mockReturnValue(7);
  expect(start(transition, handler, 3)).toBe(7);
  expect(handler).toHaveBeenCalledExactlyOnceWith(3);
  expect(transition).not.toHaveBeenCalled();
}

export function checkOrder() {
  const transition = vi.fn<TransitionStartFunction>();
  const handler = vi.fn<() => Promise<void>>().mockResolvedValue();
  void start(transition, handler);
  expect(handler).toHaveBeenCalledOnce();
  expect(transition).toHaveBeenCalledOnce();
  expect(handler.mock.invocationCallOrder[0]).toBeLessThan(
    transition.mock.invocationCallOrder[0] ?? 0,
  );
}

test(
  "a synchronous handler runs directly and preserves its result",
  checkSynchronous,
);

test(
  "a promise handler starts before its returned promise enters a transition",
  checkOrder,
);
