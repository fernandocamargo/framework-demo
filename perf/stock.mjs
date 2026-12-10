export const open = (page, base) => page.goto(`${base}/stock`);

export const inspect = async (page) =>
  (await page.locator("#stock-headline").isVisible()) &&
  (await page.getByRole("table").getByRole("row").count()) === 4 &&
  (await page.getByRole("article").getByRole("listitem").count()) === 5 &&
  (
    await page.getByRole("article").getByRole("listitem").first().textContent()
  ).includes("Lamp A");

/** The skins and languages sit in the footer's preferences popover, which the platform opens. */
export const openPreferences = (page) =>
  page.getByRole("button", { name: /^(Preferences|Preferências):/ }).click();

export const darken = async (page) => {
  await openPreferences(page);
  await page.getByRole("button", { exact: true, name: "dark" }).click();
};

/** Whether one settings button is pressed: the settings show a group for the locale and one for the skin. The popover may be closed, so hidden buttons count. */
export const isPressed = async (page, name) =>
  (await page
    .getByRole("button", {
      exact: true,
      includeHidden: true,
      name,
      pressed: true,
    })
    .count()) === 1;

export const inspectSkin = async (page, locale = "en-US", skin = "dark") =>
  (await inspect(page)) &&
  (await isPressed(page, locale)) &&
  (await isPressed(page, skin)) &&
  (await page
    .locator(
      `style[data-component="components/root"][data-skin="${skin}"][media="all"]`,
    )
    .evaluateAll(isActive)) &&
  (await page
    .locator(
      `style[data-component="components/app/routes/stock"][data-skin="${skin === "dark" ? "default" : skin}"][media="all"]`,
    )
    .evaluateAll(isActive));

export const isActive = ([element]) =>
  !!element?.sheet && !element.sheet.disabled;

export const STOCK_COLD = { act: open, check: inspect, name: "open Stock" };

export const STOCK_STEPS = [
  STOCK_COLD,
  { act: darken, check: inspectSkin, name: "change Stock skin" },
];

export const SETTINGS = "components/app/components/settings";

/** The settings and their child folders, such as each choice: a skin change moves which button is pressed. */
export const isSettings = (path) =>
  path === SETTINGS || path.startsWith(`${SETTINGS}/`);

export const isUnexpectedRender = (cold, call) =>
  call.kept && call.phase !== cold && !isSettings(call.path);
