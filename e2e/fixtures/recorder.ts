import { expect, type Page } from "@playwright/test";

import { settle } from "./navigation.ts";

export const resolveTarget = async (page: Page, id: string) => {
  const handle = await page.waitForFunction(
    (target) => {
      const recorder = (
        window as typeof window & {
          __showcaseRecorder?: {
            contractId: string;
            resolveTarget: (id: string) => HTMLElement | null;
          };
        }
      ).__showcaseRecorder;
      if (!recorder) return false;
      if (recorder.contractId !== "showcase-product-search@1") {
        throw new Error(`Unknown recorder contract: ${recorder.contractId}`);
      }
      const element = recorder.resolveTarget(target);
      return element instanceof HTMLElement ? element : false;
    },
    id,
    { timeout: 5000 },
  );
  const element = handle.asElement();
  if (!element) {
    await handle.dispose();
    throw new Error(`Recorder target ${id} is not an element`);
  }
  return element;
};

export const searchProducts = async (
  page: Page,
  query: "lamp" | "lamp b",
  expected: "oneLamp" | "threeLamps",
) => {
  const search = await resolveTarget(page, "products.search");
  try {
    await search.fill(query);
  } finally {
    await search.dispose();
  }
  const apply = await resolveTarget(page, "products.applyFilters");
  try {
    await apply.click();
  } finally {
    await apply.dispose();
  }
  await settle(page);
  await expect
    .poll(async () => {
      const status = await resolveTarget(page, "products.status");
      try {
        return (await status.isVisible())
          ? await status.evaluate((node) => node.innerText.trim())
          : "";
      } finally {
        await status.dispose();
      }
    })
    .toBe(
      expected === "threeLamps"
        ? "3 products matching “lamp”"
        : "1 product matching “lamp b”",
    );
};
