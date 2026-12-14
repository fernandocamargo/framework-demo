export const open = (page, base) => page.goto(`${base}/stock`);

export const inspect = async (page) =>
  (await page.locator("#stock-headline").isVisible()) &&
  (await page.getByRole("table").getByRole("row").count()) === 4 &&
  (await page.getByRole("article").getByRole("listitem").count()) === 5 &&
  (
    await page.getByRole("article").getByRole("listitem").first().textContent()
  ).includes("Lamp A");

/** Color mode and language sit in the footer's preferences popover, which the platform opens. */
export const openPreferences = (page) =>
  page.getByRole("button", { name: /^(Preferences|Preferências):/ }).click();

export const darken = async (page) => {
  await openPreferences(page);
  await page.getByRole("button", { exact: true, name: "Dark" }).click();
};

/** The preferences popover may be closed, so hidden buttons count. */
export const isPressed = async (page, name) =>
  (await page
    .getByRole("button", {
      exact: true,
      includeHidden: true,
      name,
      pressed: true,
    })
    .count()) === 1;

export const isMode = async (page, mode) =>
  (await page
    .locator(`[class~="components/root"][data-mode="${mode}"]`)
    .count()) === 1;

export const inspectMode = async (page, locale = "en-US", mode = "dark") =>
  (await inspect(page)) &&
  (await isPressed(page, locale)) &&
  (await isMode(page, mode)) &&
  (await page
    .locator(
      'style[data-component="components/root"][data-skin="default"][media="all"]',
    )
    .evaluateAll(isActive)) &&
  (await page
    .locator(
      'style[data-component="components/app/routes/stock"][data-skin="default"][media="all"]',
    )
    .evaluateAll(isActive));

export const isActive = ([element]) =>
  !!element?.sheet && !element.sheet.disabled;

export const STOCK_COLD = { act: open, check: inspect, name: "open Stock" };

export const STOCK_STEPS = [
  STOCK_COLD,
  { act: darken, check: inspectMode, name: "change Stock color mode" },
];

export const SETTINGS = "components/app/components/settings";

/** The settings and their child folders, such as each choice: a color mode change moves which button is pressed. */
export const isSettings = (path) =>
  path === SETTINGS || path.startsWith(`${SETTINGS}/`);

export const isUnexpectedRender = (cold, call) =>
  call.kept &&
  call.phase !== cold &&
  call.path !== "components/root" &&
  !isSettings(call.path);
