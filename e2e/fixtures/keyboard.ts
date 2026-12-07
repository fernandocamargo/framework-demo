import type { Page } from "@playwright/test";
import { detectPlatform, resolveModifier } from "@tanstack/react-hotkeys";

export const readAgent = () => navigator.userAgent;

/**
 * The key the page's hotkey library presses for `Mod`. Playwright's `ControlOrMeta` follows the
 * machine, but its WebKit reports a Mac on every machine, so on Linux the two would disagree.
 */
export const readPrimary = async (page: Page) =>
  resolveModifier("Mod", detectPlatform(await page.evaluate(readAgent)));

export const pressPrimary = async (page: Page, key: string) =>
  page.keyboard.press(`${await readPrimary(page)}+${key}`);
