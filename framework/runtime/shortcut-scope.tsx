import type { ErrorInfo, ReactNode } from "react";
import { createContext, lazy, Suspense, use, useId } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { report } from "./errors";

export const LAUNCHERS = "framework:commands";
export const EXCLUSIVE = { allow: [LAUNCHERS] };

export const load = async () => {
  const { Scope } = await import("./command-bindings");

  return { default: Scope };
};

export const Provider = lazy(load);

export const Context = createContext<string | undefined>(undefined);

export const reportScopeError = (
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

export const Provide = ({ children }: { children?: ReactNode }) => {
  const scope = useId();
  const parent = use(Context);

  return (
    <Context value={scope}>
      {children}
      <ErrorBoundary fallback={null} onError={reportScopeError}>
        <Suspense fallback={null}>
          <Provider parent={parent} scope={scope} />
        </Suspense>
      </ErrorBoundary>
    </Context>
  );
};

export default Provide;
