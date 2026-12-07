import type {
  HotkeyRegistrationView,
  HotkeyScopesState,
} from "@tanstack/react-hotkeys";
import {
  HotkeyManager,
  HotkeysProvider,
  useFormatForDisplay,
  useHotkey,
  useHotkeys,
} from "@tanstack/react-hotkeys";
import type { Dispatch, SetStateAction, TransitionStartFunction } from "react";
import { lazy, Suspense } from "react";
import { flushSync } from "react-dom";

import { Trigger } from "./commands";
import { Context, EXCLUSIVE, LAUNCHERS } from "./shortcut-scope";
import { OPTIONS } from "./shortcuts";
import type {
  Command,
  CommandViewProps,
  Origin,
  CommandProps as Props,
} from "./types.ts";

export const read = ({
  active,
  exclusive,
  suspended,
}: HotkeyScopesState): Origin => ({
  exclusive,
  scopes: ["global", ...active].filter(
    includes.bind(undefined, suspended, false),
  ),
});

export const includes = (
  scopes: readonly string[],
  expected: boolean,
  scope: string,
) => scopes.includes(scope) === expected;

export const open = (setOrigin: Dispatch<SetStateAction<null | Origin>>) =>
  setOrigin(read(HotkeyManager.getInstance().scopes.state));

export const close = (setOrigin: Dispatch<SetStateAction<null | Origin>>) =>
  setOrigin(null);

export const dismiss = (
  setOrigin: Dispatch<SetStateAction<null | Origin>>,
  isOpen: boolean,
) => {
  if (!isOpen) close(setOrigin);
};

export const belongs = (
  origin: Origin,
  registration: Pick<HotkeyRegistrationView, "options" | "target">,
) =>
  Boolean(registration.options.meta?.name) &&
  origin.scopes.includes(registration.options.scope ?? "global");

export const remains = (
  origin: Origin,
  scopes: HotkeyScopesState,
  registration: Pick<HotkeyRegistrationView, "options" | "target">,
) =>
  belongs(origin, registration) &&
  registration.options.enabled !== false &&
  (registration.options.scope === undefined ||
    registration.options.scope === "global" ||
    scopes.active.includes(registration.options.scope)) &&
  (origin.exclusive === null || scopes.active.includes(origin.exclusive)) &&
  (!("isConnected" in registration.target) || registration.target.isConnected);

export const describe = (
  origin: Origin,
  scopes: HotkeyScopesState,
  format: ReturnType<typeof useFormatForDisplay>,
  registration: HotkeyRegistrationView,
): Command => ({
  available: remains(origin, scopes, registration),
  id: registration.id,
  keys: format(registration.hotkey),
  label: registration.options.meta?.name ?? "",
});

export const select = (
  origin: null | Origin,
  scope: string,
  setOrigin: Dispatch<SetStateAction<null | Origin>>,
  id: number | string,
) => {
  const manager = HotkeyManager.getInstance();
  const registration = manager.registrations.state.get(String(id));

  if (
    !origin ||
    !registration ||
    manager.scopes.state.exclusive !== scope ||
    !remains(origin, manager.scopes.state, registration)
  )
    return;

  // React Aria must release inert content and restore focus before a focus command runs.
  flushSync(close.bind(undefined, setOrigin));
  const current = manager.registrations.state.get(String(id));

  if (
    !current ||
    current.options.enabled === false ||
    !manager.isScopeActive(current.options.scope)
  )
    return;

  current.callback(new KeyboardEvent("keydown"), current);
};

export const load = () => import("./command-panel");

export const Panel = lazy(load);

export const Hint = ({ hotkey }: Required<Pick<Props, "hotkey">>) => {
  const format = useFormatForDisplay();

  return format(hotkey);
};

export const Wait = ({ onClose }: Pick<CommandViewProps, "onClose">) => {
  // Cancel loading before an underlying React Aria overlay handles Escape.
  useHotkey("Escape", onClose, {
    ...OPTIONS,
    capture: true,
    stopPropagation: true,
  });

  return null;
};

export const Show = ({
  active = false,
  capture,
  className,
  description,
  getContainer,
  hotkey,
  label,
  onWarm,
  origin,
  pending,
  scope,
  searchable = false,
  setOrigin,
  startTransition,
  view,
}: Props & {
  active?: boolean;
  capture?: Dispatch<SetStateAction<null | Origin>>;
  description: string;
  onWarm: () => void;
  origin: null | Origin;
  pending: boolean;
  scope: string;
  setOrigin: Dispatch<SetStateAction<null | Origin>>;
  startTransition: TransitionStartFunction;
}) => {
  const onOpen = startTransition.bind(
    undefined,
    open.bind(undefined, capture ?? setOrigin),
  );

  const onClose = close.bind(undefined, setOrigin);
  const onOpenChange = dismiss.bind(undefined, setOrigin);
  const onSelect = select.bind(undefined, origin, scope, setOrigin);

  useHotkeys(
    hotkey
      ? [
          {
            callback: onOpen,
            hotkey,
            options: { enabled: origin === null, meta: { name: label } },
          },
        ]
      : [],
    OPTIONS,
  );

  return (
    <HotkeysProvider
      scope={origin || active ? scope : undefined}
      exclusive={origin || active ? EXCLUSIVE : undefined}
    >
      <Context value={origin || active ? scope : undefined}>
        <Trigger
          className={className}
          description={description}
          hotkey={hotkey}
          label={label}
          onOpen={onOpen}
          onWarm={onWarm}
          pending={pending}
        />
        {pending && <Wait onClose={onClose} />}
        <Suspense fallback={pending ? null : <Wait onClose={onClose} />}>
          {origin && (
            <Panel
              className={className}
              getContainer={getContainer}
              onClose={onClose}
              onOpenChange={onOpenChange}
              onSelect={onSelect}
              origin={origin}
              searchable={searchable}
              view={view}
              title={label}
            />
          )}
        </Suspense>
      </Context>
    </HotkeysProvider>
  );
};

export const Scope = ({
  parent,
  scope,
}: {
  parent: string | undefined;
  scope: string;
}) => (
  <HotkeysProvider defaultOptions={{ hotkey: { scope: parent } }}>
    <HotkeysProvider scope={scope} exclusive={EXCLUSIVE}>
      {null}
    </HotkeysProvider>
  </HotkeysProvider>
);

export const Provide = (props: Parameters<typeof Show>[0]) => (
  <HotkeysProvider scope={LAUNCHERS}>
    <Show {...props} />
  </HotkeysProvider>
);

export default Provide;
