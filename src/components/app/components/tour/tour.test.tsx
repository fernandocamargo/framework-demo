import { HotkeyManager } from "@tanstack/react-hotkeys";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { Profiler, Suspense } from "react";
import type { ProfilerOnRenderCallback, ReactNode } from "react";
import { I18nProvider } from "react-aria-components";
import { ErrorBoundary } from "react-error-boundary";
import { useSelector } from "react-redux";
import { MemoryRouter, useLocation } from "react-router";

import { people } from "@/clients/dummyjson/auth";
import Settings from "@/components/app/components/settings";
import Tour from "@/components/app/components/tour";
import load from "@/components/app/components/tour/helpers/panel";
import { createHttp } from "@/helpers/http";
import type { FlatSession } from "framework";
import {
  Clients,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

// Import the lazy panel once before the tests, so its first transform is not part of a test's wait.
beforeAll(load);

afterEach(cleanup);

export const reply = async () => Response.json(people[0]);

export const select = (state: FlatSession) =>
  state["settings/i18n/locale"] ?? "en-US";

export const Provide = ({ children }: { children: ReactNode }) => {
  const locale = useSelector(select);

  return <I18nProvider locale={locale}>{children}</I18nProvider>;
};

export const ShowAddress = () => {
  const { pathname, search } = useLocation();

  return <output data-testid="address">{pathname + search}</output>;
};

export const show = (onRender: ProfilerOnRenderCallback) =>
  render(
    <div className="components/root">
      <Session>
        <Clients
          value={{
            dummyjson: createHttp({
              baseUrl: "https://example.test",
              wire: reply,
            }),
          }}
        >
          <QueryClientProvider client={queries}>
            <MemoryRouter initialEntries={["/orders"]}>
              <Provide>
                <ShowAddress />
                <input aria-label="Tour shortcut input" />
                <ErrorBoundary fallback={<p>Tour failed.</p>}>
                  <Suspense fallback={null}>
                    <Profiler onRender={onRender} id="tour">
                      <Tour />
                    </Profiler>
                    <Settings />
                  </Suspense>
                </ErrorBoundary>
              </Provide>
            </MemoryRouter>
          </QueryClientProvider>
        </Clients>
      </Session>
    </div>,
  );

export const verifyRegistered = () =>
  expect(HotkeyManager.getInstance().getRegistrationCount()).toBe(1);

export const openPreferences = async () => {
  const trigger = await screen.findByRole("button", {
    name: /^(Preferences|Preferências):/,
  });

  const dialog = document.querySelector<HTMLDialogElement>(
    "dialog#preferences[popover]",
  );

  if (!dialog) throw new Error("Missing preferences popover.");

  expect(trigger.getAttribute("popovertarget")).toBe(dialog.id);
  fireEvent.click(trigger);

  // JSDOM does not activate popovers.
  dialog.open = true;
};

export async function verifyClosed() {
  const onRender = vi.fn<ProfilerOnRenderCallback>();
  show(onRender);
  await screen.findByRole("button", { name: "Take the tour" });
  await waitFor(verifyRegistered);
  await openPreferences();
  onRender.mockClear();
  fireEvent.click(screen.getByRole("button", { name: "broadsheet" }));
  expect(onRender).not.toHaveBeenCalled();
  expect(screen.queryByRole("complementary")).toBeNull();
}

test("a skin change renders no closed tour component", verifyClosed);

export async function open(launcher: HTMLElement) {
  fireEvent.click(launcher);
  await load();
}

export async function verifyAppearance() {
  show(vi.fn<ProfilerOnRenderCallback>());
  await openPreferences();
  fireEvent.click(await screen.findByRole("button", { name: "pt-BR" }));
  fireEvent.click(screen.getByRole("button", { name: "broadsheet" }));
  fireEvent.click(await screen.findByRole("button", { name: "Escuro" }));
  await act(
    open.bind(
      undefined,
      await screen.findByRole("button", { name: "Fazer o tour" }),
    ),
  );
  await screen.findByRole("complementary", { name: "Tour guiado" });
  fireEvent.click(screen.getByRole("button", { name: "en-US" }));
  fireEvent.click(screen.getByRole("button", { name: "default" }));
  fireEvent.click(
    await screen.findByRole("button", { name: "Close the tour" }),
  );
  await screen.findByRole("button", { name: "Fazer o tour" });
  expect(
    screen
      .getByRole("button", { name: "broadsheet" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
  expect(
    (await screen.findByRole("button", { name: "Escuro" })).getAttribute(
      "aria-pressed",
    ),
  ).toBe("true");
  expect(screen.queryByRole("complementary")).toBeNull();
}

test("the panel captures appearance when the launcher opens", verifyAppearance);

export async function verifyLifecycle() {
  show(vi.fn<ProfilerOnRenderCallback>());
  await openPreferences();
  fireEvent.click(await screen.findByRole("button", { name: "en-US" }));

  const launcher = await screen.findByRole("button", {
    name: "Take the tour",
  });

  expect(launcher.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("complementary")).toBeNull();
  fireEvent.keyDown(document.body, { code: "KeyT", key: "t" });
  fireEvent.keyUp(document.body, { code: "KeyT", key: "t" });
  await screen.findByRole("complementary", { name: "Guided tour" });
  expect(launcher.getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByTestId("address").textContent).toBe(
    "/products?sort=price:desc",
  );
  fireEvent.keyDown(document.body, { code: "KeyT", key: "t" });
  fireEvent.keyUp(document.body, { code: "KeyT", key: "t" });
  expect(screen.queryByRole("complementary")).not.toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Close the tour" }));
  expect(launcher.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("complementary")).toBeNull();
  expect(screen.getByTestId("address").textContent).toBe("/products");
  fireEvent.click(launcher);
  await screen.findByRole("complementary", { name: "Guided tour" });
  expect(screen.getByTestId("address").textContent).toBe(
    "/products?sort=price:desc",
  );
  fireEvent.click(screen.getByRole("button", { name: "Close the tour" }));
  const input = screen.getByRole("textbox", { name: "Tour shortcut input" });
  input.focus();
  fireEvent.keyDown(input, { code: "KeyT", key: "t" });
  fireEvent.keyUp(input, { code: "KeyT", key: "t" });
  expect(screen.queryByRole("complementary")).toBeNull();
}

test(
  "the disclosure supports T, navigation, close and reopen",
  verifyLifecycle,
);
