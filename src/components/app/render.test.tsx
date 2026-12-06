import { act, cleanup, render, screen } from "@testing-library/react";
import { setupServer } from "msw/node";
import { I18nProvider } from "react-aria-components";
import { createMemoryRouter, RouterProvider } from "react-router";

import createCountries from "@/clients/countries";
import countries from "@/clients/countries/mocks";
import createFrankfurter from "@/clients/frankfurter";
import frankfurter from "@/clients/frankfurter/mocks";
import createKraken from "@/clients/kraken";
import kraken from "@/clients/kraken/mocks";
import App from "@/components/app";
import Report from "@/components/app/routes/report";
import {
  Clients,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

/** The clients the Report's services read, as Root provides them. */
export const create = () => ({
  countries: createCountries(),
  frankfurter: createFrankfurter(),
  kraken: createKraken(),
});

export const server = setupServer(...countries, ...frankfurter, ...kraken);

export const start = () => server.listen({ onUnhandledFrame: "error" });

export const reset = () => {
  cleanup();
  queries.clear();
};

beforeAll(start);

afterEach(reset);

afterAll(server.close.bind(server));

export const showApp = (locale: string) =>
  act(async () =>
    render(
      <QueryClientProvider client={queries}>
        <Session>
          <Clients value={create()}>
            <I18nProvider locale={locale}>
              <RouterProvider
                router={createMemoryRouter(
                  [
                    {
                      children: [{ element: <Report />, path: "report" }],
                      element: <App />,
                    },
                  ],
                  { initialEntries: ["/report"] },
                )}
              />
            </I18nProvider>
          </Clients>
        </Session>
      </QueryClientProvider>,
    ),
  );

export async function checkNavigation() {
  await showApp("en");

  expect(
    await screen.findByRole("heading", { name: "Stockroom" }),
  ).toBeTruthy();
  expect(
    await screen.findByRole("link", { current: "page", name: "Report" }),
  ).toBeTruthy();
  expect(
    (await screen.findByRole("link", { name: "Stock" })).getAttribute("href"),
  ).toBe("/stock");
  expect(
    screen.getByRole("link", { name: "Stock" }).hasAttribute("aria-current"),
  ).toBe(false);
  const skip = screen.getByRole("link", { name: "Skip to main content" });

  expect(skip.getAttribute("href")).toBe("#main");
  expect(skip.closest("header")?.firstElementChild).toBe(skip);
  expect(screen.getByRole("main").tabIndex).toBe(-1);
  expect(await screen.findByRole("article")).toBeTruthy();
}

export async function checkLocale() {
  await showApp("pt-BR");

  expect(
    await screen.findByRole("link", { current: "page", name: "Relatório" }),
  ).toBeTruthy();
  expect(
    screen
      .getByRole("link", { name: "Ir para o conteúdo principal" })
      .getAttribute("href"),
  ).toBe("#main");
  expect(
    (await screen.findByRole("link", { name: "Estoque" })).getAttribute("href"),
  ).toBe("/stock");
}

test(
  "the app renders its route tree and labels the navigation links",
  checkNavigation,
);

test("the navigation link labels follow the app locale", checkLocale);
