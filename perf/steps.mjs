const reportIsVisible = async (page) =>
  (await page
    .getByRole("heading", { name: "The dollar fell 4% against BRL" })
    .count()) === 1 &&
  (await page
    .getByRole("table", { name: "USD reference rates" })
    .getByRole("row")
    .count()) === 8;

export const STEPS = [
  {
    act: (page, base) => page.goto(`${base}/report?source=baseline`),
    check: reportIsVisible,
    name: "open the exchange-rate report",
  },
  {
    act: (page) =>
      page.getByText("Where currencies are listed", { exact: true }).click(),
    check: (page) => page.getByText("Brazil", { exact: true }).isVisible(),
    name: "show currency locations",
  },
  {
    act: (page) =>
      page.getByRole("link", { exact: true, name: "Report" }).click(),
    check: async (page) =>
      new URL(page.url()).search === "" && (await reportIsVisible(page)),
    name: "open the same report from navigation",
  },
  {
    act: (page) => page.goBack(),
    check: async (page) =>
      new URL(page.url()).search === "?source=baseline" &&
      (await reportIsVisible(page)) &&
      (await page.getByText("Brazil", { exact: true }).isVisible()),
    name: "return to the same report through history",
  },
];

// A first visit in another locale and skin: the checks read no messages, so they
// hold in any locale. The headline is shown, and the rates table has its EUR row.
export const REPORT_COLD = {
  act: (page, base) => page.goto(`${base}/report`),
  check: async (page) =>
    (await page.locator("#report-headline").isVisible()) &&
    (await page.getByRole("row", { name: /EUR/ }).first().isVisible()),
  name: "open the exchange-rate report",
};
