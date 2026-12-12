import type { ErrorInfo, ReactNode } from "react";
import { createContext, lazy, Suspense, use, useId } from "react";

import { Catch } from "./boundary";
import { markResource, report } from "./errors";

export const LAUNCHERS = "framework:commands";
export const EXCLUSIVE = { allow: [LAUNCHERS] };

export const load = async () => {
  const { Scope } = await import("./command-bindings").catch(
    markResource.bind(undefined, "framework/shortcuts", "scope"),
  );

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
    folder: "framework/shortcuts",
    handled: true,
    inline: true,
    source: "scope",
    surface: "resource",
  });
};

export const Provide = ({ children }: { children?: ReactNode }) => {
  const scope = useId();
  const parent = use(Context);

  return (
    <Context value={scope}>
      {children}
      <Catch
        fallback={null}
        folder="framework/shortcuts"
        onError={reportScopeError}
        source="scope"
      >
        <Suspense fallback={null}>
          <Provider parent={parent} scope={scope} />
        </Suspense>
      </Catch>
    </Context>
  );
};

export default Provide;
