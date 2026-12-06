import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { act, Suspense } from "react";
import { I18nProvider } from "react-aria-components";

import { queries, QueryClientProvider, Session } from "framework/testing";

import List from "./components/list";

export const choose = vi.fn<(id: number | string) => void>();
export const close = vi.fn<() => void>();

export const commands = [
  { available: true, id: "next", keys: "]", label: "Next page" },
  { available: false, id: "previous", keys: "[", label: "Previous page" },
];

export const show = () =>
  render(
    <QueryClientProvider client={queries}>
      <Session>
        <I18nProvider locale="en-US">
          <Suspense>
            <List
              commands={commands}
              onClose={close}
              onSelect={choose}
              title="Commands"
              searchable
            />
          </Suspense>
        </I18nProvider>
      </Session>
    </QueryClientProvider>,
  );

export const verify = () =>
  expect(screen.getAllByRole("menuitem")).toHaveLength(1);

export async function checkCollection() {
  await act(show);
  expect(await screen.findAllByRole("menuitem")).toHaveLength(2);
  expect(document.activeElement).toBe(screen.getByRole("searchbox"));
  expect(
    screen
      .getByRole("menuitem", { name: /Previous page/ })
      .getAttribute("aria-disabled"),
  ).toBe("true");
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "next" },
  });
  await waitFor(verify);
  fireEvent.click(screen.getByRole("menuitem", { name: /Next page/ }));
  expect(choose.mock.calls[0]?.[0]).toBe("next");
}

afterEach(cleanup);

test(
  "the native collection filters folder items and selects their registration id",
  checkCollection,
);
