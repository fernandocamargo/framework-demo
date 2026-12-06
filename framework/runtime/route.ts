import type { FetchQueryOptions } from "@tanstack/query-core";
import { createContext } from "react";
import { useRevalidator, useRouteError } from "react-router";
import type { LoaderFunctionArgs } from "react-router";

import { queries } from "./queries";

/** The nearest folder's resolved route read. */
export const RouteData = createContext<unknown>(undefined);

/**
 * A failed route import or a departure releases the navigation's critical reads. The loader
 * holds the composed signal itself: WebKit before 325360@main collects an `AbortSignal.any()`
 * result that only a `Request` follows, and that request then never aborts (WebKit bug 329251).
 */
export const prepare = <Value>(
  module: FetchQueryOptions<Value>,
  navigation: LoaderFunctionArgs,
) => {
  navigation.request.signal.throwIfAborted();
  const controller = new AbortController();
  void (
    queries.getQueryCache().find(module)?.promise ??
    queries.ensureQueryData(module)
  ).catch(controller.abort.bind(controller));

  return {
    ...navigation,
    signal: AbortSignal.any([navigation.request.signal, controller.signal]),
  };
};

export const useFailure = (_folder?: string) => {
  const error = useRouteError();
  const { revalidate } = useRevalidator();

  return { error, resetErrorBoundary: revalidate };
};
