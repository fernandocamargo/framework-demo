import type { ErrorInfo } from "react";
import { lazy, Suspense, useSyncExternalStore } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { report, toasts } from "./errors";
import type { ToastOutletProps } from "./types";

export const subscribe = (listener: () => void) => toasts.subscribe(listener);

export const hasVisible = () => toasts.visibleToasts.length > 0;

export const loadRegion = () => import("./toast-region");

export const Region = lazy(loadRegion);

export const reportRegionError = (
  cause: unknown,
  { componentStack }: ErrorInfo,
) => {
  report(cause, {
    componentStack,
    handled: true,
    inline: true,
    surface: "resource",
  });
};

export const ToastOutlet = (props: ToastOutletProps) => {
  const visible = useSyncExternalStore(subscribe, hasVisible, hasVisible);

  return visible ? (
    <ErrorBoundary fallback={null} onError={reportRegionError}>
      <Suspense fallback={null}>
        <Region {...props} />
      </Suspense>
    </ErrorBoundary>
  ) : null;
};

export default ToastOutlet;
