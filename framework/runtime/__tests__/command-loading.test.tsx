import { HotkeyManager, useHotkeys } from "@tanstack/react-hotkeys";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import type { Dispatch, SetStateAction } from "react";
import { lazy, startTransition } from "react";
import { Button, Dialog, Modal, ModalOverlay } from "react-aria-components";

import Bindings from "#framework/runtime/command-bindings.tsx";
import Commands, {
  load as loadBindings,
} from "#framework/runtime/commands.tsx";
import type {
  Command,
  CommandViewProps,
  Origin,
} from "#framework/runtime/commands.tsx";
import { OPTIONS } from "#framework/runtime/shortcuts";

export const preload = vi.fn<() => Promise<{ default: typeof Show }>>();

export const run = vi.fn<() => void>();
export const dismiss = vi.fn<(isOpen: boolean) => void>();

export const find = () => document.querySelector<HTMLElement>("#probe-root");

export const renderCommand = (
  onSelect: CommandViewProps["onSelect"],
  command: Command,
) => (
  <Button
    key={command.id}
    isDisabled={!command.available}
    onPress={onSelect.bind(undefined, command.id)}
  >
    {command.label}
  </Button>
);

export const Show = ({
  commands,
  onClose,
  onSelect,
  title,
}: CommandViewProps) => (
  <Dialog aria-label={title}>
    <Button onPress={onClose}>Close</Button>
    {!!commands.length && (
      <div>{commands.map(renderCommand.bind(undefined, onSelect))}</div>
    )}
  </Dialog>
);

export const hold =
  vi.fn<(resolve: (module: { default: typeof Show }) => void) => void>();

export const loadView = () => new Promise<{ default: typeof Show }>(hold);

export const View = lazy(loadView);

export function Render() {
  useHotkeys(
    [{ callback: run, hotkey: "]", options: { meta: { name: "Next page" } } }],
    OPTIONS,
  );

  return (
    <div id="probe-root">
      <Commands
        className="palette"
        getContainer={find}
        hotkey="Mod+K"
        label="Commands"
        load={preload}
        view={View}
      />
    </div>
  );
}

export const Nest = () => (
  <ModalOverlay onOpenChange={dismiss} isOpen>
    <Modal>
      <Dialog aria-label="Route">
        <Render />
      </Dialog>
    </Modal>
  </ModalOverlay>
);

export function reset() {
  cleanup();
  HotkeyManager.resetInstance();
  vi.clearAllMocks();
}

afterEach(reset);

export async function open() {
  fireEvent.click(screen.getByRole("button", { name: "Commands" }));
  await loadBindings();
}

export function escape() {
  fireEvent.keyDown(document.body, { code: "Escape", key: "Escape" });
}

export function next() {
  fireEvent.keyDown(document.body, { code: "BracketRight", key: "]" });
}

export const verifyLoaded = () =>
  expect(
    screen.getByRole("button", { name: "Commands" }).getAttribute("aria-busy"),
  ).toBeNull();

export async function finish() {
  const resolve = hold.mock.calls[0]?.[0];

  if (!resolve) throw new Error("Missing view loader");
  resolve({ default: Show });
  await import("#framework/runtime/command-panel.tsx");
}

export const focus = () =>
  screen.getByRole("button", { name: "Commands" }).focus();

export async function verifyPendingPanel() {
  await import("#framework/runtime/command-panel.tsx");
  render(<Nest />);
  expect(screen.queryByText("Mod+K")).toBeNull();
  act(focus);
  await act(loadBindings);
  expect(preload).toHaveBeenCalledTimes(1);
  await act(loadBindings);
  await act(open);
  expect(
    screen.getByRole("button", { name: "Commands" }).getAttribute("aria-busy"),
  ).toBe("true");
  expect(screen.queryByText("Commands…")).toBeNull();
  fireEvent.keyDown(screen.getByRole("dialog", { name: "Route" }), {
    code: "Escape",
    key: "Escape",
  });
  expect(dismiss).not.toHaveBeenCalled();
  expect(
    screen.getByRole("button", { name: "Commands" }).getAttribute("aria-busy"),
  ).toBeNull();
  fireEvent.keyUp(document.body, { code: "Escape", key: "Escape" });
  cleanup();

  render(<Render />);
  await act(loadBindings);
  await act(open);
  expect(
    screen.getByRole("button", { name: "Commands" }).getAttribute("aria-busy"),
  ).toBe("true");
  expect(screen.queryByText("Commands…")).toBeNull();
  act(next);
  const commandsDuringLoad = run.mock.calls.length;
  act(escape);
  await act(finish);
  await waitFor(verifyLoaded);
  const openedAfterEscape = screen.queryByRole("dialog", { name: "Commands" });
  expect({
    commandsDuringLoad,
    openedAfterEscape: Boolean(openedAfterEscape),
  }).toEqual({
    commandsDuringLoad: 0,
    openedAfterEscape: false,
  });
}

test(
  "loading commands isolate keys and Escape cancels the pending open",
  verifyPendingPanel,
);

export const urgent = Promise.withResolvers<{ default: typeof Show }>();

export const loadUrgent = () => urgent.promise;

export const Urgent = lazy(loadUrgent);
export const change = vi.fn<Dispatch<SetStateAction<null | Origin>>>();

export async function verifyUrgent() {
  await import("#framework/runtime/command-panel.tsx");
  render(
    <Bindings
      startTransition={startTransition}
      className="palette"
      description="urgent"
      getContainer={find}
      hotkey="Mod+K"
      label="Commands"
      onWarm={run}
      origin={{ exclusive: null, scopes: ["global"] }}
      scope="urgent"
      setOrigin={change}
      view={Urgent}
      pending
    />,
  );
  expect(
    screen.getByRole("button", { name: "Commands" }).getAttribute("aria-busy"),
  ).toBe("true");
  expect(HotkeyManager.getInstance().getRegistrationCount()).toBe(2);
  act(escape);
  expect(change).toHaveBeenCalledExactlyOnceWith(null);
}

test(
  "an urgent pending panel registers Escape once while its view suspends",
  verifyUrgent,
);
