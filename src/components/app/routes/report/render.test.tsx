import { act, cleanup, render, screen } from "@testing-library/react";
import { http } from "msw";
import { setupServer } from "msw/node";
import { I18nProvider } from "react-aria-components";
import { MemoryRouter } from "react-router";

import createCountries from "@/clients/countries";
import { BASE_URL as COUNTRIES_URL } from "@/clients/countries/constants";
import { directory } from "@/clients/countries/fixtures";
import createFrankfurter from "@/clients/frankfurter";
import { BASE_URL, RATES_PATH } from "@/clients/frankfurter/constants";
import { rates } from "@/clients/frankfurter/fixtures";
import createKraken from "@/clients/kraken";
import kraken from "@/clients/kraken/mocks";
import Report from "@/components/app/routes/report";
import {
  Clients,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

export const server = setupServer(...kraken);

export const start = () => server.listen({ onUnhandledFrame: "error" });

export const reset = () => {
  cleanup();
  queries.clear();
  server.resetHandlers();
};

beforeAll(start);

afterEach(reset);

afterAll(server.close.bind(server));

export async function verify(locale: string) {
  const observations = Promise.withResolvers<Response>();
  const countries = Promise.withResolvers<Response>();

  server.use(
    http.get(`${BASE_URL}${RATES_PATH}`, () => observations.promise),
    http.get(`${COUNTRIES_URL}/`, () => countries.promise),
  );

  render(
    <QueryClientProvider client={queries}>
      <Session>
        <Clients
          value={{
            countries: createCountries(),
            frankfurter: createFrankfurter(),
            kraken: createKraken(),
          }}
        >
          <I18nProvider locale={locale}>
            <MemoryRouter>
              <Report />
            </MemoryRouter>
          </I18nProvider>
        </Clients>
      </Session>
    </QueryClientProvider>,
  );

  const article = await screen.findByRole("article");
  const heading = screen.getByRole("heading", { level: 2 });
  const abstract = article.querySelector('[itemprop="abstract"]');
  const source = screen.getByRole("link");

  expect(heading.textContent).toBe(
    locale === "pt-BR" ? "Taxas de câmbio" : "Exchange rates",
  );
  expect(heading.getAttribute("itemprop")).toBe("headline");
  expect(abstract?.textContent).toContain("7");
  expect(source.getAttribute("href")).toBe("https://frankfurter.dev/");
  expect(await screen.findByRole("status")).toBeTruthy();

  expect(screen.queryByRole("table")).toBeNull();

  const printed = screen.getByRole("table", { hidden: true });

  expect(printed.querySelector("caption")?.textContent).toBe(
    locale === "pt-BR" ? "Taxas de referência do dólar" : "USD reference rates",
  );

  expect(printed.querySelectorAll("thead th")).toHaveLength(5);
  expect(printed.querySelectorAll('tbody[aria-hidden="true"] tr')).toHaveLength(
    7,
  );

  await act(async () => observations.resolve(Response.json(rates)));
  expect(screen.getByRole("table", { hidden: true })).toBe(printed);
  expect(screen.queryByRole("table")).toBeNull();
  await act(async () => countries.resolve(Response.json(directory)));

  const table = await screen.findByRole("table", {
    name:
      locale === "pt-BR"
        ? "Taxas de referência do dólar"
        : "USD reference rates",
  });

  expect(table.querySelectorAll("tbody tr")).toHaveLength(7);
  expect(screen.getByRole("article")).toBe(article);
  expect(screen.getByRole("heading", { level: 2 })).toBe(heading);
  expect(article.querySelector('[itemprop="abstract"]')).toBe(abstract);
  // Sections inside the result wait for their own feeds. The result itself waits no more.
  expect(
    article.querySelector(
      '[class~="components/app/routes/report/components/rates"][aria-busy="true"]',
    ),
  ).toBeNull();
  expect(article.querySelector('[itemprop="dateModified"]')).toBeTruthy();
}

test.each(["en", "pt-BR"])(
  "the static Report header renders before both reads settle (%s)",
  verify,
);
