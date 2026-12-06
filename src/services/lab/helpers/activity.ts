import type {
  MutationCacheNotifyEvent,
  QueryCacheNotifyEvent,
  QueryKey,
} from "@tanstack/react-query";

import { record } from "@/store/slices/lab/helpers/session";
import { queries } from "framework";

export const receiveQuery = (event: QueryCacheNotifyEvent) => {
  if (event.type !== "updated") return;

  const queryKey = read(event.query);

  if (queryKey[1] !== "read") return;

  const path =
    queryKey[2] === "operation"
      ? queryKey.slice(3, 5).join("#")
      : String(queryKey[2]);

  switch (event.action.type) {
    case "error":
      record("failed", path);
      break;
    case "invalidate":
      record("stale", path);
      break;
    case "success":
      record("read", path);
      break;
    default:
      break;
  }
};

export const read = ({ queryKey }: { queryKey: QueryKey }) => queryKey;

export const receiveMutation = (event: MutationCacheNotifyEvent) => {
  if (event.type !== "updated") return;

  const path = JSON.stringify(event.mutation.options.mutationKey ?? ["write"]);

  if (event.action.type === "pending" || event.action.type === "success")
    record("write", path);

  if (event.action.type === "error") record("failed", path);
};

export const stopQueries = queries.getQueryCache().subscribe(receiveQuery);

export const stopMutations = queries
  .getMutationCache()
  .subscribe(receiveMutation);

export const stop = () => {
  stopQueries();
  stopMutations();
};

if (import.meta.hot) import.meta.hot.dispose(stop);
