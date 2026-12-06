import { Predicate } from "effect";
import { useTransition } from "react";
import type { TransitionStartFunction } from "react";

import { partOf, report } from "./errors";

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
) => {
  const [pending, transition] = useTransition();

  const action = (start<Parameters, Answer>).bind(
    undefined,
    transition,
    handler,
  );

  return [charted ? handler : action, charted ? false : pending] as const;
};
