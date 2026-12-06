import { HotkeyManager, HotkeysProvider } from "@tanstack/react-hotkeys";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import type { FormEvent } from "react";
import { Button, Dialog } from "react-aria-components";

import Action from "@/components/app/routes/products/routes/bulk-price/components/action";

export const prevent = (
  submit: () => void,
  event: FormEvent<HTMLFormElement>,
) => {
  event.preventDefault();
  submit();
};

export function verifySubmitting(submitting: boolean) {
  const run = vi.fn<() => void>();
  const submitted = vi.fn<() => void>();

  render(
    <form onSubmit={prevent.bind(undefined, submitted)}>
      <Action
        run={run}
        label="Continue"
        shortcut="Next step"
        submit={submitting}
        enabled
      />
    </form>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Continue" }));
  expect(run).toHaveBeenCalledTimes(submitting ? 0 : 1);
  expect(submitted).toHaveBeenCalledTimes(submitting ? 1 : 0);
}

afterEach(cleanup);

test.each([false, true])(
  "the action uses one handler or the validated native form for submit=%s",
  verifySubmitting,
);

export const verifyRegistered = () =>
  expect(HotkeyManager.getInstance().getRegistrationCount()).toBe(1);

export async function verifyShortcutFocus() {
  const run = vi.fn<() => void>();

  render(
    <HotkeysProvider defaultOptions={{ platform: "mac" }}>
      <Dialog aria-label="Bulk price change">
        <Button>Close</Button>
        <Action
          run={run}
          label="Apply to 1"
          shortcut="Apply the change"
          enabled
        />
      </Dialog>
    </HotkeysProvider>,
  );

  await waitFor(verifyRegistered);
  const button = screen.getByRole("button", { name: "Close" });
  button.focus();
  fireEvent.keyDown(button, { code: "Enter", key: "Enter", metaKey: true });
  fireEvent.keyUp(button, { code: "Enter", key: "Enter", metaKey: true });
  expect(run).not.toHaveBeenCalled();

  const dialog = screen.getByRole("dialog");
  dialog.focus();
  fireEvent.keyDown(dialog, { code: "Enter", key: "Enter", metaKey: true });
  fireEvent.keyUp(dialog, { code: "Enter", key: "Enter", metaKey: true });
  expect(run).toHaveBeenCalledOnce();
}

test(
  "a focused button consumes modified Enter but the dialog lets its shortcut run",
  verifyShortcutFocus,
);
