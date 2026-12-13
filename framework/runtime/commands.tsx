import type { Dispatch, ErrorInfo, SetStateAction } from "react";
import { lazy, Suspense, useId, useState } from "react";

import { markResource, report } from "./errors";
import { Isolate } from "./isolate";
import { queries } from "./queries";
import type { Origin, CommandProps as Props } from "./types.ts";

export type {
  Command,
  CommandViewProps,
  Origin,
  CommandProps as Props,
} from "./types.ts";

export const importBindings = () =>
  import("./command-bindings").catch(
    markResource.bind(undefined, "framework/commands", "bindings"),
  );

export const load = () =>
  queries.fetchQuery({
    queryFn: importBindings,
    queryKey: ["framework", "load", "command-bindings"],
    retry: false,
    staleTime: Infinity,
  });

export const loadHint = async () => {
  const { Hint } = await load();

  return { default: Hint };
};

export const Bindings = lazy(load);
export const Hint = lazy(loadHint);

export const show = (
  setOrigin: Dispatch<SetStateAction<null | Origin>>,
  { open }: Awaited<ReturnType<typeof load>>,
) => open(setOrigin);

export const reportOpenError = (cause: unknown) => {
  report(cause, {
    folder: "framework/commands",
    handled: true,
    source: "open",
    surface: "handler",
  });
};

export const reportResourceError = (
  source: string,
  cause: unknown,
  { componentStack }: ErrorInfo,
) => {
  report(cause, {
    componentStack,
    folder: "framework/commands",
    handled: true,
    inline: true,
    source,
    surface: "resource",
  });
};

export const open = (setOrigin: Dispatch<SetStateAction<null | Origin>>) => {
  void load().then(show.bind(undefined, setOrigin), reportOpenError);
};

export const Show = (props: Props) => {
  const { className, hotkey, label } = props;
  const [origin, setOrigin] = useState<null | Origin>(null);
  const scope = useId();
  const description = useId();
  const onOpen = open.bind(undefined, setOrigin);

  return (
    <>
      <button
        className={`${className} react-aria-Button`}
        aria-describedby={hotkey ? description : undefined}
        onClick={onOpen}
        type="button"
      >
        <span data-command-label="">{label}</span>
        {hotkey && (
          <span aria-hidden="true" id={description}>
            <kbd
              style={{
                boxSizing: "content-box",
                display: "inline-block",
                inlineSize: hotkey === "Mod+K" ? "6ch" : "1ch",
              }}
            >
              <Isolate
                fallback={hotkey}
                folder="framework/commands"
                onError={reportResourceError.bind(undefined, "hint")}
                source="hint"
              >
                <Suspense fallback={hotkey}>
                  <Hint hotkey={hotkey} />
                </Suspense>
              </Isolate>
            </kbd>
          </span>
        )}
      </button>
      <Isolate
        fallback={null}
        folder="framework/commands"
        onError={reportResourceError.bind(undefined, "bindings")}
        source="bindings"
      >
        <Suspense fallback={null}>
          <Bindings
            {...props}
            origin={origin}
            scope={scope}
            setOrigin={setOrigin}
          />
        </Suspense>
      </Isolate>
    </>
  );
};

export default Show;
