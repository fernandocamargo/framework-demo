import { HotkeyManager, useHotkeys } from "@tanstack/react-hotkeys";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { Button, Dialog } from "react-aria-components";

import Commands from "#framework/runtime/commands.tsx";
import type { CommandViewProps } from "#framework/runtime/commands.tsx";
import { queries } from "#framework/runtime/queries";
import { OPTIONS } from "#framework/runtime/shortcuts";

export const run = vi.fn<() => void>();

export const register = () => {
  HotkeyManager.getInstance().register("/", run, {
    meta: { name: "Search catalogue" },
  });
};

export async function settle<Value>(
  resolve: (value: Value) => void,
  value: Value,
) {
  resolve(value);
}

export const find = () => document.querySelector<HTMLElement>("#command-root");

export const renderCommand = ({
  available,
  id,
  label,
}: CommandViewProps["commands"][number]) => (
  <Button key={id} isDisabled={!available}>
    {label}
  </Button>
);

export const View = ({ commands, title }: CommandViewProps) => (
  <Dialog aria-label={title}>
    {!!commands.length && <div>{commands.map(renderCommand)}</div>}
  </Dialog>
);

export const Render = () => {
  useHotkeys(
    [
      {
        callback: run,
        hotkey: "[",
        options: { enabled: false, meta: { name: "Previous page" } },
      },
      {
        callback: run,
        hotkey: "]",
        options: { meta: { name: "Next page" } },
      },
    ],
    OPTIONS,
  );

  return (
    <div id="command-root">
      <Commands
        className="palette"
        getContainer={find}
        label="Commands"
        view={View}
      />
    </div>
  );
};

export const reset = () => {
  cleanup();
  HotkeyManager.resetInstance();
  vi.restoreAllMocks();
};

afterEach(reset);

export async function verifyStartup() {
  const bindings = await import("#framework/runtime/command-bindings.tsx");
  await bindings.load();
  const initial = Promise.withResolvers<typeof bindings>();
  const opening = Promise.withResolvers<typeof bindings>();
  vi.spyOn(queries, "fetchQuery")
    .mockReturnValueOnce(initial.promise)
    .mockReturnValueOnce(opening.promise);

  render(<Render />);
  fireEvent.click(screen.getByRole("button", { name: "Commands" }));
  await act(
    (settle<typeof bindings>).bind(undefined, initial.resolve, bindings),
  );
  await act(
    (settle<typeof bindings>).bind(undefined, opening.resolve, bindings),
  );

  expect(
    (await screen.findByRole("button", { name: "Previous page" })).hasAttribute(
      "disabled",
    ),
  ).toBe(true);
  expect(
    screen.getByRole("button", { name: "Next page" }).hasAttribute("disabled"),
  ).toBe(false);
  act(register);
  expect(screen.getByRole("button", { name: "Search catalogue" })).toBeTruthy();
}

test(
  "a first click preserves page commands when bindings mount before opening settles",
  verifyStartup,
);
