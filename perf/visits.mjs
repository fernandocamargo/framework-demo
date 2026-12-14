import { inspectMode, isMode, isPressed, STOCK_COLD } from "./stock.mjs";

export const visits = ["report", "maps", "stock"];

export const select = (visit) => {
  if (visit && !visits.includes(visit))
    throw new Error(`Unknown VISIT: ${visit}. Use ${visits.join(", ")}.`);

  return visit ? [visit] : visits;
};

/** Whether the seeded settings took. Counts, so it never waits. */
export async function isSeeded(page, [locale, mode]) {
  const sheets = await page
    .locator(
      'head style[data-component="components/root"][data-skin="default"][media="all"]',
    )
    .count();

  return (
    sheets === 1 &&
    (await isPressed(page, locale)) &&
    (await isMode(page, mode))
  );
}

/** A step's check, and the seed's: a seed that did not take would run the visit in English, and pass. */
export async function checkSeeded(seed, step, page) {
  return step === STOCK_COLD
    ? inspectMode(page, ...seed)
    : (await step.check(page)) && isSeeded(page, seed);
}

/** The cold step of a seeded visit, which also checks that the seed took. */
export function seededStep(seed, step) {
  return { ...step, check: checkSeeded.bind(undefined, seed, step) };
}
