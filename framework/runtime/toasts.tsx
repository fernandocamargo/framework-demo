import { lazy, Suspense, useSyncExternalStore } from "react";

import { toasts } from "./errors";
import type { ToastOutletProps } from "./types";

export const subscribe = (listener: () => void) => toasts.subscribe(listener);

export const hasVisible = () => toasts.visibleToasts.length > 0;

export const loadRegion = () => import("./toast-region");

export const Region = lazy(loadRegion);

export const ToastOutlet = (props: ToastOutletProps) => {
  const visible = useSyncExternalStore(subscribe, hasVisible, hasVisible);

  return visible ? (
    <Suspense fallback={null}>
      <Region {...props} />
    </Suspense>
  ) : null;
};

export default ToastOutlet;
