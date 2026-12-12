import { useMutation } from "@tanstack/react-query";
import { Predicate } from "effect";
import { useTransition } from "react";
import type { TransitionStartFunction } from "react";

import { partOf, report, toError } from "./errors";
import { queries } from "./queries";

export const recover = (
  folder: string | undefined,
  inline: boolean,
  source: string | undefined,
  cause: unknown,
) => {
  if (partOf(cause) !== "write")
    report(cause, {
      folder,
      handled: true,
      inline,
      source,
      surface: partOf(cause) ?? "handler",
    });
};

export const finish = () => undefined;

export const keep = <Answer>(answer: Answer) => answer;

/** The mutation cache reports write failures. A transition completes after recovery. */
export const run = <Answer>(
  folder: string | undefined,
  inline: boolean,
  source: string | undefined,
  answer: PromiseLike<Answer>,
) =>
  Promise.resolve(answer).then(
    finish,
    recover.bind(undefined, folder, inline, source),
  );

export const start = <Parameters extends unknown[], Answer>(
  transition: TransitionStartFunction,
  handler: (...parameters: Parameters) => Answer,
  ...parameters: Parameters
) => {
  const answer = handler(...parameters);

  if (Predicate.isPromiseLike(answer))
    return transition(run.bind(undefined, undefined, false, undefined, answer));

  return answer;
};

export const guard = <Parameters extends unknown[], Answer>(
  folder: string | undefined,
  inline: boolean,
  source: string | undefined,
  handler: (...parameters: Parameters) => Answer,
  ...parameters: Parameters
) => {
  try {
    const answer = handler(...parameters);

    return Predicate.isPromiseLike(answer)
      ? Promise.resolve(answer).then(
          keep,
          recover.bind(undefined, folder, inline, source),
        )
      : answer;
  } catch (cause) {
    recover(folder, inline, source, cause);

    return undefined;
  }
};

export const useHandler = <Parameters extends unknown[], Answer>(
  handler: (...parameters: Parameters) => Answer,
  charted = false,
  inline = false,
  folder?: string,
  name?: string,
) => {
  const source = name ? `handlers.${name}` : undefined;
  const [pending, transition] = useTransition();

  const { error, mutateAsync, reset } = useMutation(
    {
      meta: {
        frameworkFolder: folder,
        frameworkHandler: true,
        frameworkInline: inline,
        frameworkSource: source,
      },
      mutationFn: finishPromise,
    },
    queries,
  );

  const action = (start<Parameters, Answer | Promise<void>>).bind(
    undefined,
    transition,
    (execute<Parameters, Answer>).bind(undefined, mutateAsync, reset, handler),
  );

  const chartedAction = (guard<Parameters, Answer>).bind(
    undefined,
    folder,
    inline,
    source,
    handler,
  );

  return [
    charted ? chartedAction : action,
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
