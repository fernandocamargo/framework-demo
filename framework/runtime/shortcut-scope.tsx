import { createContext, lazy, Suspense, use, useId } from "react";
import type { ReactNode } from "react";

export const LAUNCHERS = "framework:commands";
export const EXCLUSIVE = { allow: [LAUNCHERS] };

export const load = async () => {
  const { Scope } = await import("./command-bindings");

  return { default: Scope };
};

export const Provider = lazy(load);

export const Context = createContext<string | undefined>(undefined);

export const Provide = ({ children }: { children?: ReactNode }) => {
  const scope = useId();
  const parent = use(Context);

  return (
    <Context value={scope}>
      {children}
      <Suspense fallback={null}>
        <Provider parent={parent} scope={scope} />
      </Suspense>
    </Context>
  );
};

export default Provide;
