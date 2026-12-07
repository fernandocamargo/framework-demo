import type {
  ComponentProps,
  Dispatch,
  SetStateAction,
  TransitionStartFunction,
} from "react";
import {
  lazy,
  Suspense,
  useId,
  useOptimistic,
  useState,
  useTransition,
} from "react";
import type { ButtonRenderProps } from "react-aria-components";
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

export const open = async (
  setOrigin: Dispatch<SetStateAction<null | Origin>>,
  startTransition: TransitionStartFunction,
) => {
  const bindings = await load();
  startTransition(show.bind(undefined, setOrigin, bindings));
};

export const capture = (
  setOptimisticOrigin: Dispatch<SetStateAction<null | Origin>>,
  setOrigin: Dispatch<SetStateAction<null | Origin>>,
  origin: SetStateAction<null | Origin>,
) => {
  setOptimisticOrigin(origin);
  setOrigin(origin);
};

export const warm = async (loadView: Props["load"]) => {
  const [bindings] = await Promise.all([load(), loadView?.()]);
  await bindings.load();
};

export const preload = (loadView: Props["load"]) => void warm(loadView);

export const render = (
  properties: ComponentProps<"button">,
  { isPending }: ButtonRenderProps,
) => (
  <button {...properties} aria-busy={isPending || undefined} type="button" />
);

export const Trigger = ({
  className,
  description,
  hotkey,
  label,
  onOpen,
  onWarm,
  pending = false,
}: Pick<Props, "className" | "hotkey" | "label"> & {
  description: string;
  onOpen: () => void;
  onWarm: () => void;
  pending?: boolean;
}) => (
  <Button
    className={`${className} react-aria-Button`}
    aria-busy={pending || undefined}
    render={render}
    aria-describedby={description}
    aria-label={label}
    isPending={pending}
    onFocus={onWarm}
    onHoverStart={onWarm}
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
          <Suspense fallback={null}>
            <Hint hotkey={hotkey} />
          </Suspense>
        </kbd>
      ) : (
        label
      )}
    </span>
  </Button>
);

export const Show = (props: Props) => {
  const [origin, setOrigin] = useState<null | Origin>(null);

  // Keep the captured origin active while the panel transition suspends.
  const [optimisticOrigin, setOptimisticOrigin] = useOptimistic(origin);

  const [pending, startTransition] = useTransition();
  const scope = useId();
  const description = useId();

  const onCapture = capture.bind(undefined, setOptimisticOrigin, setOrigin);

  const onOpen = startTransition.bind(
    undefined,
    open.bind(undefined, onCapture, startTransition),
  );

  const onWarm = preload.bind(undefined, props.load);

  const trigger = (
    <Trigger
      {...props}
      description={description}
      onOpen={onOpen}
      onWarm={onWarm}
      pending={pending}
    />
  );

  const waiting = (
    <Trigger
      {...props}
      description={description}
      onOpen={onOpen}
      onWarm={onWarm}
      pending
    />
  );

  return (
    <Suspense fallback={pending ? waiting : trigger}>
      <Bindings
        {...props}
        description={description}
        onWarm={onWarm}
        origin={origin}
        pending={pending}
        scope={scope}
        setOrigin={setOrigin}
        startTransition={startTransition}
        active={optimisticOrigin !== null}
        capture={onCapture}
      />
    </Suspense>
  );
};

export default Show;
