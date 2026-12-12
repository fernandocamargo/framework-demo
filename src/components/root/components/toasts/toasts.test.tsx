import { QueryClientProvider } from "@tanstack/react-query";
import { act, cleanup, render } from "@testing-library/react";
import { I18nProvider } from "react-aria-components";
import { afterEach, expect, test } from "vitest";

import { loadRegion } from "@/../framework/runtime/toasts";
import { report, toasts } from "framework";
import { queries } from "framework/testing";

import Toasts from ".";
import { loadNotification } from "./helpers/queue";

export const clear = () => {
  cleanup();
  toasts.clear();
  queries.clear();
};

export async function verifyMessages() {
  // The region portals into Root's element, as it does in the app.
  const shown = render(
    <div className="components/root">
      <QueryClientProvider client={queries}>
        <I18nProvider locale="pt-BR">
          <Toasts />
        </I18nProvider>
      </QueryClientProvider>
    </div>,
  );

  await act(deliver.bind(undefined, new Error("Offline")));
  await shown.findByText("Não foi possível concluir a ação. Tente novamente.");
  const region = shown.getByRole("region", { name: "Erros" });

  const toast = shown.getByRole("alertdialog", {
    name: "Não foi possível concluir a ação. Tente novamente.",
  });

  expect(region.classList.contains("components/root/components/toasts")).toBe(
    true,
  );
  expect(region.parentElement?.classList.contains("components/root")).toBe(
    true,
  );
  expect(region.hasAttribute("data-react-aria-top-layer")).toBe(true);
  expect(
    toast.classList.contains(
      "components/root/components/toasts/components/notification",
    ),
  ).toBe(true);
  const button = shown.getByRole("button", { name: "Dispensar notificação" });
  await act(click.bind(undefined, button));
  expect(
    shown.queryByText("Não foi possível concluir a ação. Tente novamente."),
  ).toBeNull();
}

export const deliver = async (cause: Error) => {
  report(cause);
  // The toast region and notification view have separate lazy imports.
  await Promise.all([loadRegion(), loadNotification()]);
};

export const click = async (button: HTMLElement) => button.click();

afterEach(clear);

test("the toast translates its message and supports dismissal", verifyMessages);
