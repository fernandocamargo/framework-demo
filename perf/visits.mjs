import { inspectSkin, STOCK_COLD } from "./stock.mjs";

export const visits = ["report", "maps", "stock"];

export const select = (visit) => {
  if (visit && !visits.includes(visit))
    throw new Error(`Unknown VISIT: ${visit}. Use ${visits.join(", ")}.`);

  return visit ? [visit] : visits;
};

/** Whether the seeded locale and skin took: their settings button is pressed and the skin's sheets are on. Counts, so it never waits. */
export async function isSeeded(page, [locale, skin]) {
  // The settings show a group for the locale and one for the skin: both buttons are pressed. The
  // preferences popover may be closed, so hidden buttons count.
  const pressed = Math.min(
    await page
      .getByRole("button", {
        exact: true,
        includeHidden: true,
        name: locale,
        pressed: true,
      })
      .count(),
    await page
      .getByRole("button", {
        exact: true,
        includeHidden: true,
        name: skin,
        pressed: true,
      })
      .count(),
  );

  const sheets = await page
    .locator(`head style[data-component][data-skin="${skin}"][media="all"]`)
    .count();

  return pressed > 0 && sheets > 0;
}

/** A step's check, and the seed's: a seed that did not take would run the visit in English, and pass. */
export async function checkSeeded(seed, step, page) {
  return step === STOCK_COLD
    ? inspectSkin(page, ...seed)
    : (await step.check(page)) && isSeeded(page, seed);
}

/** The cold step of a seeded visit, which also checks that the seed took. */
export function seededStep(seed, step) {
  return { ...step, check: checkSeeded.bind(undefined, seed, step) };
}
