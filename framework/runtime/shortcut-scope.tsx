import {
  createContext,
  lazy,
  Suspense,
  use,
  useId,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";
import type { DataRouter, RouteMatch } from "react-router";
import { UNSAFE_DataRouterContext, UNSAFE_RouteContext } from "react-router";

export const LAUNCHERS = "framework:commands";
export const EXCLUSIVE = { allow: [LAUNCHERS] };

export const load = async () => {
  const { Scope } = await import("./command-bindings");

  return { default: Scope };
};

export const Provider = lazy(load);

export const Context = createContext<string | undefined>(undefined);

export const ignore = () => undefined;

export const subscribe = (
  router: DataRouter | undefined,
  receive: () => void,
) => router?.subscribe(receive) ?? ignore;

export const matches = (id: string, match: RouteMatch) => match.route.id === id;

export const read = (router: DataRouter | undefined, id: string | undefined) =>
  !id || !router || router.state.matches.some(matches.bind(undefined, id));

export const Provide = ({ children }: { children?: ReactNode }) => {
  const scope = useId();
  const parent = use(Context);
  const router = use(UNSAFE_DataRouterContext)?.router;
  const id = use(UNSAFE_RouteContext).matches.at(-1)?.route.id;

  // The address can commit before React removes the previous route's dialog.
  const enabled = useSyncExternalStore(
    subscribe.bind(undefined, router),
    read.bind(undefined, router, id),
    read.bind(undefined, router, id),
  );

  return (
    <Context value={scope}>
      {children}
      <Suspense fallback={null}>
        <Provider enabled={enabled} parent={parent} scope={scope} />
      </Suspense>
    </Context>
  );
};

export default Provide;
