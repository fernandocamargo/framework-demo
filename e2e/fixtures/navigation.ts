import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

export const hasTransitioned = () =>
  !CSS.supports("selector(:active-view-transition)") ||
  !document.documentElement.matches(":active-view-transition");

export const settle = async (page: Page) => {
  await expect.poll(page.evaluate.bind(page, hasTransitioned)).toBe(true);
};
