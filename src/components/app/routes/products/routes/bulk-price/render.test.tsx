import { OpenFeatureProvider } from "@openfeature/react-sdk";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { getResponse } from "msw";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { createMemoryRouter, RouterProvider } from "react-router";

import { people } from "@/clients/dummyjson/auth";
import handlers from "@/clients/dummyjson/mocks";
import { ready } from "@/clients/flags";
import Bulk from "@/components/app/routes/products/routes/bulk-price";
import { createHttp } from "@/helpers/http";
import type { Wire } from "@/helpers/http/types";
import {
  Clients,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

export const intercept: Wire = async (address, init) => {
  if (new URL(address).pathname === "/auth/me") return Response.json(people[2]);

  const response = await getResponse(handlers, new Request(address, init));

  if (!response) throw new Error(`Missing bulk fixture: ${address}`);

  return response;
};

export const fail = () => <p>Failed to render</p>;

export async function verifyEscape(refocusing: boolean) {
  await ready;

  if (refocusing)
    vi.useFakeTimers({
      shouldAdvanceTime: true,
      toFake: ["setTimeout", "clearTimeout"],
    });

  const clients = {
    dummyjson: createHttp({
      baseUrl: "https://dummyjson.com",
      wire: intercept,
    }),
  };

  const router = createMemoryRouter(
    [
      {
        element: <Bulk />,
        path: "/products/bulk-price",
      },
      { element: <p>Catalogue</p>, path: "/products" },
    ],
    { initialEntries: ["/products/bulk-price?extra=keep&q=lamp"] },
  );

  render(
    <OpenFeatureProvider>
      <Session>
        <Clients value={clients}>
          <QueryClientProvider client={queries}>
            <ErrorBoundary FallbackComponent={fail}>
              <Suspense fallback={null}>
                <div className="components/root">
                  <RouterProvider router={router} />
                </div>
              </Suspense>
            </ErrorBoundary>
          </QueryClientProvider>
        </Clients>
      </Session>
    </OpenFeatureProvider>,
  );
  await screen.findByText("You are not granted price changes.");
  const next = await screen.findByRole("button", { name: "Next: the rule" });
  expect(next.matches(":disabled")).toBe(false);
  expect(
    screen.getByRole("combobox", { name: "Category" }).matches(":disabled"),
  ).toBe(false);
  expect(screen.queryByRole("table")).toBeNull();
  fireEvent.click(next);
  const preview = await screen.findByRole("button", { name: "Next: preview" });
  expect(preview.matches(":disabled")).toBe(false);
  act(() => preview.focus());
  fireEvent.click(preview);
  await screen.findByRole("table");
  expect(screen.queryByRole("button", { name: /^Apply to/ })).toBeNull();

  // React Aria blurs after 500 ms, then restores virtual focus on the next frame.
  if (refocusing) await act(() => vi.advanceTimersByTime(500));
  await waitFor(() =>
    expect(document.activeElement).toBe(
      screen.getByRole("dialog", { name: "Bulk price change" }),
    ),
  );
  fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
  await waitFor(() => expect(router.state.location.pathname).toBe("/products"));
  expect(router.state.location.search).toBe("?extra=keep&q=lamp");
}

export const reset = () => {
  cleanup();
  vi.useRealTimers();
  queries.clear();
  sessionStorage.clear();
};

afterEach(reset);

test.each([false, true])(
  "a refused preview closes on Escape and retains every catalogue parameter (dialog refocus: %s)",
  verifyEscape,
);
