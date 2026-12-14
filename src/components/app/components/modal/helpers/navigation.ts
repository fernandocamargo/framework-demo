import type { NavigateFunction } from "react-router";

import { send } from "@/components/app/helpers/intent";

export const dismiss = (
  navigate: NavigateFunction,
  pathname: string,
  parameters: URLSearchParams,
  onDismiss?: () => void,
  intent?: EventTarget,
) => {
  if (onDismiss) return onDismiss();

  if (intent && !send(intent)) return;

  // Remove page inertness before React Aria restores focus on the next animation frame.
  return navigate(
    { pathname, search: parameters.toString() },
    { flushSync: true, preventScrollReset: true, viewTransition: true },
  );
};
