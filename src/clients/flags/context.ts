import { OpenFeature } from "@openfeature/web-sdk";
import { matchQuery, QueryObserver } from "@tanstack/react-query";
import type {
  QueryCacheNotifyEvent,
  QueryObserverResult,
} from "@tanstack/react-query";

import { profile } from "@/services/auth";
import type { Profile } from "@/services/auth/types";
import { identify, queries, report } from "framework";

import type { Context } from "./types";

export const options = identify(profile);

export const describe = (person: null | Profile) => ({
  role: person?.role ?? "guest",
  targetingKey: person ? String(person.id) : "guest",
});

export const synchronize = async (context: Context) => {
  await OpenFeature.setContext(context);

  return context;
};

export const reportContextError = (cause: unknown) => {
  report(cause, {
    folder: "clients/flags",
    handled: true,
    inline: true,
    source: "context",
    surface: "read",
  });
};

export const receive = ({ data, isSuccess }: QueryObserverResult<Context>) => {
  if (isSuccess) void synchronize(data).catch(reportContextError);
};

export const reconnect = (
  observer: QueryObserver<null | Profile, Error, Context>,
  event: QueryCacheNotifyEvent,
) => {
  // Clearing removes the observed query; its replacement needs the same observer.
  if (
    event.type === "added" &&
    matchQuery({ exact: true, queryKey: options.queryKey }, event.query)
  )
    observer.setOptions(observer.options);
};

export const stop = (unsubscribe: () => void, disconnect: () => void) => {
  disconnect();
  unsubscribe();
};

export const subscribe = () => {
  const observer = new QueryObserver<null | Profile, Error, Context>(queries, {
    enabled: false,
    notifyOnChangeProps: ["data"],
    queryKey: options.queryKey,
    select: describe,
  });

  const unsubscribe = observer.subscribe(receive);

  const disconnect = queries
    .getQueryCache()
    .subscribe(reconnect.bind(undefined, observer));

  receive(observer.getCurrentResult());

  return stop.bind(undefined, unsubscribe, disconnect);
};
