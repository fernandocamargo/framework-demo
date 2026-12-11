import { MutationObserver } from "@tanstack/query-core";
import { Predicate } from "effect";
import { useState, useSyncExternalStore, useTransition } from "react";
import type { TransitionStartFunction } from "react";

import { partOf, report, toError } from "./errors";
import { queries } from "./queries";

export const recover = (cause: unknown) => {
  if (partOf(cause) !== "write")
    report(cause, { handled: true, surface: partOf(cause) ?? "handler" });
};

export const finish = () => undefined;

/** The mutation cache reports write failures. A transition completes after recovery. */
export const run = <Answer>(answer: PromiseLike<Answer>) =>
  Promise.resolve(answer).then(finish, recover);

export const start = <Parameters extends unknown[], Answer>(
  transition: TransitionStartFunction,
  handler: (...parameters: Parameters) => Answer,
  ...parameters: Parameters
) => {
  const answer = handler(...parameters);

  if (Predicate.isPromiseLike(answer))
    return transition(run.bind(undefined, answer));

  return answer;
};

export const createObserver = (inline: boolean) =>
  new MutationObserver<void, Error, PromiseLike<unknown>>(queries, {
    meta: { frameworkHandler: true, frameworkInline: inline },
    mutationFn: finishPromise,
  });

export const subscribeObserver = (
  observer: MutationObserver<void, Error, PromiseLike<unknown>>,
  inline: boolean,
  listener: () => void,
) => {
  observer.setOptions({
    meta: { frameworkHandler: true, frameworkInline: inline },
    mutationFn: finishPromise,
  });

  return observer.subscribe(listener);
};

export const readError = (
  observer: MutationObserver<void, Error, PromiseLike<unknown>>,
) => observer.getCurrentResult().error;

export const useHandler = <Parameters extends unknown[], Answer>(
  handler: (...parameters: Parameters) => Answer,
  charted = false,
  inline = false,
) => {
  const [pending, transition] = useTransition();
  const initObserver = createObserver.bind(undefined, inline);
  const [observer] = useState(initObserver);

  const error = useSyncExternalStore(
    subscribeObserver.bind(undefined, observer, inline),
    readError.bind(undefined, observer),
    readError.bind(undefined, observer),
  );

  const action = (start<Parameters, Answer | Promise<void>>).bind(
    undefined,
    transition,
    (execute<Parameters, Answer>).bind(undefined, observer, handler),
  );

  return [
    charted ? handler : action,
    charted ? false : pending,
    error,
  ] as const;
};

export const finishPromise = async (answer: PromiseLike<unknown>) => {
  try {
    await answer;
  } catch (cause) {
    throw toError(cause);
  }
};

export const execute = <Parameters extends unknown[], Answer>(
  observer: MutationObserver<void, Error, PromiseLike<unknown>>,
  handler: (...parameters: Parameters) => Answer,
  ...parameters: Parameters
) => {
  observer.reset();

  try {
    const answer = handler(...parameters);

    return Predicate.isPromiseLike(answer)
      ? observer.mutate(answer).catch(finish)
      : answer;
  } catch (cause) {
    return observer.mutate(Promise.reject(cause)).catch(finish);
  }
};
