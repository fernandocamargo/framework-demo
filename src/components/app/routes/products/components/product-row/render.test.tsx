import { OpenFeatureProvider } from "@openfeature/react-sdk";
import { OpenFeature } from "@openfeature/web-sdk";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { Suspense } from "react";
import { MemoryRouter } from "react-router";

import { people } from "@/clients/dummyjson/auth";
import { ready } from "@/clients/flags";
import Row from "@/components/app/routes/products/components/product-row";
import { createHttp } from "@/helpers/http";
import type { Wire } from "@/helpers/http/types";
import {
  Clients,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

import { find } from "./mocks";

export async function verifyBusy() {
  await ready;
  await OpenFeature.setContext({ role: "admin", targetingKey: "1" });
  const response = Promise.withResolvers<Response>();

  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(Response.json(people[0]))
    .mockReturnValue(response.promise);

  const clients = {
    dummyjson: createHttp({ baseUrl: "https://dummyjson.com", wire }),
  };

  render(
    <OpenFeatureProvider>
      <Session>
        <Clients value={clients}>
          <QueryClientProvider client={queries}>
            <MemoryRouter>
              <Suspense fallback={null}>
                <ul>
                  <Row product={find(0)} />
                </ul>
              </Suspense>
            </MemoryRouter>
          </QueryClientProvider>
        </Clients>
      </Session>
    </OpenFeatureProvider>,
  );

  const button = await screen.findByRole("button", {
    name: "Add one to stock",
  });

  await waitFor(() => expect(queries.isFetching()).toBe(0));
  wire.mockClear();
  button.focus();
  fireEvent.click(button);
  await waitFor(() => expect(button.getAttribute("aria-busy")).toBe("true"));
  expect(document.activeElement).toBe(button);
  expect(button.hasAttribute("disabled")).toBe(false);
  fireEvent.click(button);
  expect(wire).toHaveBeenCalledOnce();
  await act(async () =>
    response.resolve(Response.json({ ...find(0), stock: 1 })),
  );
  await waitFor(() => expect(button.getAttribute("aria-busy")).toBe("false"));
  expect(document.activeElement).toBe(button);
}

export const reset = () => {
  cleanup();
  queries.clear();
};

afterEach(reset);

test(
  "stock writes preserve the button's busy attribute and keyboard focus",
  verifyBusy,
);
