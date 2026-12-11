import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { lazy, Suspense, use } from "react";
import type { ComponentType } from "react";
import { Disclosure, I18nProvider } from "react-aria-components";
import { MemoryRouter, useLocation, useNavigate } from "react-router";

import type { Settings } from "@/store/slices/lab/types";
import { make, queries, QueryClientProvider, Session } from "framework/testing";

import type { Props } from "./components/panel/types";
import { start } from "./handlers";
import { render as renderContent } from "./helpers/content";

afterEach(cleanup);

export const defer = <Value,>() => {
  const receive =
    vi.fn<(resolve: (value: PromiseLike<Value> | Value) => void) => void>();

  const promise = new Promise<Value>(receive);
  const [resolve] = receive.mock.calls[0] ?? [];

  if (!resolve) throw new Error("Expected the promise resolver.");

  return { promise, resolve };
};

export const ShowPanel = () => <aside aria-label="Guided tour" />;

export const ShowTour = ({
  change,
  Panel,
}: {
  change: (changes: Partial<Settings>) => void;
  Panel: ComponentType<Props>;
}) => {
  const navigate = useNavigate();
  const expand = make(start, { change, navigate });

  return (
    <Disclosure onExpandedChange={expand}>
      {renderContent.bind(
        undefined,
        {
          label: "Take the tour",
          loading: "Loading the tour…",
          shortcut: "Start the tour",
        },
        Panel,
      )}
    </Disclosure>
  );
};

export const ShowAddress = ({ ready }: { ready: Promise<void> }) => {
  const { pathname, search } = useLocation();

  if (pathname === "/products") use(ready);

  return <p data-testid="address">{pathname + search}</p>;
};

export async function verifyOpening() {
  const panel = defer<{ default: typeof ShowPanel }>();
  const route = defer<void>();

  const load = vi
    .fn<() => typeof panel.promise>()
    .mockReturnValueOnce(panel.promise);

  const Panel = lazy(load);
  const change = vi.fn<(changes: Partial<Settings>) => void>();

  render(
    <QueryClientProvider client={queries}>
      <Session>
        <I18nProvider locale="en-US">
          <Suspense fallback={<p>Route loading</p>}>
            <MemoryRouter initialEntries={["/orders"]} useTransitions={false}>
              <ShowTour change={change} Panel={Panel} />
              <ShowAddress ready={route.promise} />
            </MemoryRouter>
          </Suspense>
        </I18nProvider>
      </Session>
    </QueryClientProvider>,
  );

  const launcher = await screen.findByRole("button", { name: "Take the tour" });
  const panelId = launcher.getAttribute("aria-controls");
  expect(panelId).toBeTruthy();
  expect(load).not.toHaveBeenCalled();
  await act(async () => launcher.focus());
  await act(async () => fireEvent.click(launcher));

  const disclosurePanel = panelId ? document.getElementById(panelId) : null;
  expect(disclosurePanel?.getAttribute("role")).toBe("group");

  expect(await screen.findByRole("status")).toHaveProperty(
    "textContent",
    "Loading the tour…",
  );
  // The launcher's event clears the lab's faults, so the panel's render changes nothing.
  expect(change).toHaveBeenCalledExactlyOnceWith({
    failureRate: 0,
    force: 0,
    latency: 0,
    offline: false,
  });
  expect(document.activeElement).toBe(launcher);
  expect(launcher.hasAttribute("disabled")).toBe(false);
  expect(launcher.getAttribute("aria-disabled")).toBe("true");
  expect(load).toHaveBeenCalledOnce();
  expect(screen.queryByRole("complementary")).toBeNull();
  await act(async () => fireEvent.click(launcher));
  expect(load).toHaveBeenCalledOnce();
  expect(change).toHaveBeenCalledOnce();

  await act(async () => panel.resolve({ default: ShowPanel }));
  expect(
    await screen.findByRole("complementary", { name: "Guided tour" }),
  ).toBeTruthy();
  expect(screen.queryByRole("status")).toBeNull();
  expect(screen.getByTestId("address").textContent).toBe("/orders");
  expect(document.activeElement).toBe(launcher);

  await act(async () => route.resolve());
  expect(screen.getByTestId("address").textContent).toBe(
    "/products?sort=price:desc",
  );
}

test(
  "the first open retains focus and shows loading before navigation completes",
  verifyOpening,
);
