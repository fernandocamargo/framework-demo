import { useMutation } from "@tanstack/react-query";
import { Predicate } from "effect";
import { useTransition } from "react";
import type { TransitionStartFunction } from "react";

import { toError } from "./errors";
import { finish, guard, run } from "./handler-guard";
import { queries } from "./queries";

export {
  finish,
  guard,
  keep,
  recover,
  run,
  startPending,
  usePendingHandler,
} from "./handler-guard";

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
