import type { FetchQueryOptions } from "@tanstack/query-core";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { createContext, useContext } from "react";
import {
  UNSAFE_DataRouterContext,
  useLocation,
  useNavigate,
  useRevalidator,
  useRouteError,
} from "react-router";
import type { LoaderFunctionArgs, Location } from "react-router";

import { queries } from "./queries";
import type { SnapshotRouter } from "./types.ts";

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

export const retry = async (
  router: SnapshotRouter | undefined,
  location: Location<unknown>,
  navigate: ReturnType<typeof useNavigate>,
  reset: ReturnType<typeof useQueryErrorResetBoundary>["reset"],
  revalidate: ReturnType<typeof useRevalidator>["revalidate"],
) => {
  reset();
  await revalidate();

  if (
    router?.state.location.key !== location.key ||
    router.state.errors ||
    router.state.navigation.state !== "idle"
  )
    return;

  // A replacement location resets Router's boundary even when React batches revalidation.
  return navigate(location, {
    defaultShouldRevalidate: false,
    preventScrollReset: true,
    replace: true,
    state: location.state,
  });
};

export const useFailure = (_folder?: string) => {
  const context = useContext(UNSAFE_DataRouterContext);
  const error = useRouteError();
  const location = useLocation();
  const navigate = useNavigate();
  const { reset } = useQueryErrorResetBoundary();
  const { revalidate } = useRevalidator();

  return {
    error,
    resetErrorBoundary: retry.bind(
      undefined,
      context?.router,
      location,
      navigate,
      reset,
      revalidate,
    ),
  };
};
