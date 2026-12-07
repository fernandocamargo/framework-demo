import { useMutation } from "@tanstack/react-query";
import { Predicate } from "effect";
import { useTransition } from "react";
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

export const useHandler = <Parameters extends unknown[], Answer>(
  handler: (...parameters: Parameters) => Answer,
  charted = false,
  inline = false,
) => {
  const [pending, transition] = useTransition();

  const { error, mutateAsync, reset } = useMutation(
    {
      meta: { frameworkHandler: true, frameworkInline: inline },
      mutationFn: finishPromise,
    },
    queries,
  );

  const action = (start<Parameters, Answer | Promise<void>>).bind(
    undefined,
    transition,
    (execute<Parameters, Answer>).bind(undefined, mutateAsync, reset, handler),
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
  track: (answer: PromiseLike<unknown>) => Promise<void>,
  reset: () => void,
  handler: (...parameters: Parameters) => Answer,
  ...parameters: Parameters
) => {
  reset();

  try {
    const answer = handler(...parameters);

    return Predicate.isPromiseLike(answer)
      ? track(answer).catch(finish)
      : answer;
  } catch (cause) {
    return track(Promise.reject(cause)).catch(finish);
  }
};
