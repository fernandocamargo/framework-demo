import { expect, test } from "@playwright/test";
import type { Page, Request, Route } from "@playwright/test";
import { readFile } from "node:fs/promises";
import Papa from "papaparse";

import { BASE_URL, RATES_PATH } from "../src/clients/frankfurter/constants.ts";
import { mockReport } from "./fixtures/report.ts";

export const choices = {
  english: {
    headers: ["Code", "Name", "Latest rate", "Change", "Low", "High"],
    label: "Export current results",
    locale: "en-US",
    table: "USD reference rates",
  },
  portuguese: {
    headers: ["Código", "Nome", "Última taxa", "Variação", "Mínima", "Máxima"],
    label: "Exportar resultados atuais",
    locale: "pt-BR",
    table: "Taxas de referência do dólar",
  },
};

export const select = (locale: string) =>
  localStorage.setItem(
    "persist:stockroom-session",
    JSON.stringify({
      _persist: JSON.stringify({ rehydrated: true, version: 1 }),
      "settings/i18n/locale": JSON.stringify(locale),
      "settings/style/skin": JSON.stringify("default"),
    }),
  );

export const record = (requests: string[], request: Request) => {
  const url = new URL(request.url());

  if (url.origin === BASE_URL && url.pathname === RATES_PATH)
    requests.push(request.url());
};

export const verify = async (
  { headers, label, locale, table }: (typeof choices)[keyof typeof choices],
  { page }: { page: Page },
) => {
  await mockReport(page);
  const held: Route[] = [];

  await page.route(/\/assets\/papaparse[^/]+\.js$/, hold.bind(undefined, held));
  await page.addInitScript(select, locale);
  const requests: string[] = [];

  page.on("request", record.bind(undefined, requests));
  await page.goto("/report");

  const displayed = page.getByRole("table", { name: table });
  const button = page.getByRole("button", { exact: true, name: label });

  await expect(displayed.getByRole("row")).toHaveCount(8);
  await expect(button).toBeEnabled();
  const count = requests.length;
  expect(count).toBeGreaterThan(0);

  const date = await page
    .getByRole("article")
    .locator("time")
    .filter({ visible: true })
    .getAttribute("datetime");

  const pending = page.waitForEvent("download");
  await button.focus();
  await button.press("Enter");
  await expect(button).toHaveAttribute("data-pending", "true");
  await expect(button).toBeFocused();
  await button.press("Enter");
  await expect.poll(countHeld.bind(undefined, held)).toBe(1);
  const [request] = held;

  if (!request) throw new Error("The CSV module request was not held");

  await request.continue();
  const download = await pending;

  expect(download.suggestedFilename()).toBe(`report-${date}.csv`);
  expect(download.suggestedFilename()).toBe("report-2026-10-16.csv");
  const file = await download.path();

  if (!file) throw new Error("The CSV download has no local file");

  const parsed = Papa.parse<string[]>(await readFile(file, "utf8"));

  expect(parsed.errors).toEqual([]);
  expect(parsed.data[0]).toEqual(headers);
  expect(parsed.data).toHaveLength(await displayed.getByRole("row").count());
  expect(parsed.data).toHaveLength(8);
  expect(parsed.data[1]?.[0]).toBe("AUD");
  expect(parsed.data[5]?.[0]).toBe("EUR");
  expect(parsed.data[5]?.[2]).toBe("0.875");
  await expect(button).toBeEnabled();
  await expect(button).not.toHaveAttribute("data-pending");
  await expect(button).toBeFocused();
  expect(requests).toHaveLength(count);
};

export const checkEnglish = ({ page }: { page: Page }) =>
  verify(choices.english, { page });

export const checkPortuguese = ({ page }: { page: Page }) =>
  verify(choices.portuguese, { page });

test(
  "Report exports displayed rows in English without another rates request",
  checkEnglish,
);

test(
  "Report exports displayed rows in Portuguese without another rates request",
  checkPortuguese,
);

export const hold = (held: Route[], route: Route) => {
  held.push(route);
};

export const countHeld = (held: Route[]) => held.length;
