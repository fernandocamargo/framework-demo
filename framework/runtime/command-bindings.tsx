import type {
  HotkeyRegistrationView,
  HotkeyScopesState,
  useFormatForDisplay,
} from "@tanstack/react-hotkeys";
import {
  detectPlatform,
  formatForDisplay,
  HotkeyManager,
  HotkeysProvider,
  useHotkey,
  useHotkeys,
  useHotkeysContext,
} from "@tanstack/react-hotkeys";
import type { Dispatch, SetStateAction } from "react";
import { lazy, Suspense, useState, useSyncExternalStore } from "react";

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

export const ignore = () => undefined;

export const skip = () => ignore;

/** Runs the chosen command after the overlay unmounts, releasing inert content and restoring focus. */
export const dispatchPending = (
  id: string,
  setPending: Dispatch<SetStateAction<null | string>>,
  _receive: () => void,
) => {
  setPending(null);
  const manager = HotkeyManager.getInstance();
  const current = manager.registrations.state.get(id);

  if (
    current &&
    current.options.enabled !== false &&
    manager.isScopeActive(current.options.scope)
  )
    current.callback(new KeyboardEvent("keydown"), current);

  return ignore;
};

export const finishSelection = (
  setPending: Dispatch<SetStateAction<null | string>>,
  setOrigin: Dispatch<SetStateAction<null | Origin>>,
  id: string,
) => {
  setPending(id);
  close(setOrigin);
};

export const select = (
  origin: null | Origin,
  scope: string,
  finish: (id: string) => void,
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

  finish(String(id));
};

export const load = () => import("./command-panel");

export const Panel = lazy(load);

export const Hint = ({ hotkey }: Required<Pick<Props, "hotkey">>) => {
  const context = useHotkeysContext();

  return formatForDisplay(hotkey, {
    platform: context?.defaultOptions.platform ?? detectPlatform(),
  });
};

export const Wait = ({
  label,
  onClose,
}: Pick<CommandViewProps, "onClose"> & Pick<Props, "label">) => {
  // Cancel loading before an underlying React Aria overlay handles Escape.
  useHotkey("Escape", onClose, {
    ...OPTIONS,
    capture: true,
    stopPropagation: true,
  });

  return <output>{label}…</output>;
};

export const Show = ({
  className,
  getContainer,
  hotkey,
  label,
  origin,
  scope,
  searchable = false,
  setOrigin,
  view,
}: Props & {
  origin: null | Origin;
  scope: string;
  setOrigin: Dispatch<SetStateAction<null | Origin>>;
}) => {
  const [pending, setPending] = useState<null | string>(null);
  const onOpen = open.bind(undefined, setOrigin);
  const onClose = close.bind(undefined, setOrigin);
  const onOpenChange = dismiss.bind(undefined, setOrigin);

  const onSelect = select.bind(
    undefined,
    origin,
    scope,
    finishSelection.bind(undefined, setPending, setOrigin),
  );

  useSyncExternalStore(
    origin === null && pending !== null
      ? dispatchPending.bind(undefined, pending, setPending)
      : skip,
    ignore,
    ignore,
  );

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
    <>
      {origin && (
        <HotkeysProvider scope={scope} exclusive={EXCLUSIVE}>
          <Context value={scope}>
            <Suspense fallback={<Wait label={label} onClose={onClose} />}>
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
            </Suspense>
          </Context>
        </HotkeysProvider>
      )}
    </>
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
