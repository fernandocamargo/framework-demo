import type { Dispatch, SetStateAction } from "react";
import { lazy, Suspense, useId, useState } from "react";
import { Button } from "react-aria-components";

import { queries } from "./queries";
import type { Origin, CommandProps as Props } from "./types.ts";

export type {
  Command,
  CommandViewProps,
  Origin,
  CommandProps as Props,
} from "./types.ts";

export const importBindings = () => import("./command-bindings");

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

export const open = (setOrigin: Dispatch<SetStateAction<null | Origin>>) => {
  void load().then(show.bind(undefined, setOrigin));
};

export const Show = (props: Props) => {
  const { className, hotkey, label } = props;
  const [origin, setOrigin] = useState<null | Origin>(null);
  const scope = useId();
  const description = useId();
  const onOpen = open.bind(undefined, setOrigin);

  return (
    <>
      <Button
        className={`${className} react-aria-Button`}
        aria-describedby={description}
        aria-label={label}
        onPress={onOpen}
      >
        <span id={description}>
          {hotkey ? (
            <kbd
              style={{
                display: "inline-block",
                inlineSize: hotkey === "Mod+K" ? "6ch" : "1ch",
              }}
            >
              <Suspense fallback={hotkey}>
                <Hint hotkey={hotkey} />
              </Suspense>
            </kbd>
          ) : (
            label
          )}
        </span>
      </Button>
      <Suspense fallback={null}>
        <Bindings
          {...props}
          origin={origin}
          scope={scope}
          setOrigin={setOrigin}
        />
      </Suspense>
    </>
  );
};

export default Show;
