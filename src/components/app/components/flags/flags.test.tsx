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

import { load as loadCommands } from "@/../framework/runtime/commands";
import { people } from "@/clients/dummyjson/auth";
import { ready } from "@/clients/flags";
import { serve } from "@/clients/flags/configuration";
import Flags from "@/components/app/components/flags";
import Row from "@/components/app/routes/products/components/product-row";
import { find } from "@/components/app/routes/products/components/product-row/mocks";
import { createHttp } from "@/helpers/http";
import type { Wire } from "@/helpers/http/types";
import {
  Clients,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

import loadPanel from "./helpers/list";

export const reply = async () => Response.json(people[2]);

export const open = async (launcher: HTMLElement) => {
  fireEvent.click(launcher);
  // The command shell and the flags view have separate lazy imports.
  await Promise.all([loadCommands(), loadPanel()]);
};

export const reset = () => {
  cleanup();
  queries.clear();
};

afterEach(reset);

test("the lazy panel updates every stock reader through the SDK", async () => {
  await ready;
  await OpenFeature.setContext({ role: "user", targetingKey: "3" });
  const wire = vi.fn<Wire>().mockImplementation(reply);

  const clients = {
    dummyjson: createHttp({ baseUrl: "https://dummyjson.com", wire }),
  };

  render(
    <div className="components/root">
      <OpenFeatureProvider>
        <Session>
          <Clients value={clients}>
            <QueryClientProvider client={queries}>
              <MemoryRouter>
                <Suspense fallback={null}>
                  <Flags />
                  <ul>
                    <Row product={find(0)} />
                    <Row product={find(1)} />
                  </ul>
                </Suspense>
              </MemoryRouter>
            </QueryClientProvider>
          </Clients>
        </Session>
      </OpenFeatureProvider>
    </div>,
  );
  const launcher = await screen.findByRole("button", { name: "Feature flags" });

  expect(screen.queryByRole("combobox")).toBeNull();
  expect(screen.queryByRole("button", { name: "Add one to stock" })).toBeNull();
  await act(open.bind(undefined, launcher));

  const select = await screen.findByRole("combobox", {
    name: /Stock count in the rows/,
  });

  expect(screen.getAllByRole("combobox")).toHaveLength(4);
  expect(select).toHaveProperty("value", "admins");
  fireEvent.change(select, { target: { value: "everyone" } });
  await waitFor(() =>
    expect(
      screen.getAllByRole("button", { hidden: true, name: "Add one to stock" }),
    ).toHaveLength(2),
  );
  expect(
    screen.getAllByRole("button", {
      hidden: true,
      name: "Remove one from stock",
    }),
  ).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(
    screen.getAllByRole("button", { name: "Add one to stock" }),
  ).toHaveLength(2);
  await act(async () => serve("stockCount", "admins"));
  await waitFor(() =>
    expect(
      screen.queryByRole("button", { name: "Add one to stock" }),
    ).toBeNull(),
  );
  await act(async () =>
    OpenFeature.setContext({ role: "admin", targetingKey: "1" }),
  );
  await waitFor(() =>
    expect(
      screen.getAllByRole("button", { name: "Add one to stock" }),
    ).toHaveLength(2),
  );
});
