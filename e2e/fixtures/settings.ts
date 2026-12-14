import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

import type SKINS from "../../src/store/slices/settings/style/skin/options.ts";
import { settle } from "./navigation.ts";

export const open = async (page: Page) => {
  await settle(page);

  const footer = page.getByRole("contentinfo", {
    name: /^(Tools|Ferramentas)$/,
  });

  await page
    .getByRole("button", { name: /^(Preferences|Preferências):/ })
    .or(page.getByRole("button", { name: /^(More|Mais)$/ }))
    .first()
    .waitFor();

  if (!(await footer.isVisible()))
    await page.getByRole("button", { name: /^(More|Mais)$/ }).click();

  const dialog = footer.getByRole("dialog", {
    name: /^(Preferences|Preferências):/,
  });

  if (!(await dialog.locator(":scope:popover-open").count()))
    await footer
      .getByRole("button", { name: /^(Preferences|Preferências):/ })
      .click();

  await expect(dialog.locator(":scope:popover-open")).toBeVisible();
  await expect(page.getByRole("banner")).toHaveCount(1);
};

export const choose = async (
  page: Page,
  locale: string,
  skin: (typeof SKINS)[number],
  mode: "dark" | "light" = "light",
) => {
  await open(page);
  // The legends follow the locale: English, then Brazilian Portuguese.
  const language = page.getByRole("group", { name: /^(Language|Idioma)$/ });
  const appearance = page.getByRole("group", { name: /^(Skin|Visual)$/ });

  await language.getByRole("button", { exact: true, name: locale }).click();
  await appearance.getByRole("button", { exact: true, name: skin }).click();

  const colorMode = page.getByRole("group", {
    name: /^(Color Mode|Modo de cor)$/,
  });

  const button = colorMode.getByRole("button", {
    name: mode === "dark" ? /^(Dark|Escuro)$/ : /^(Light|Claro)$/,
  });

  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await expect(colorMode.locator('[aria-pressed="true"]')).toHaveCount(1);
  await expect(
    language.getByRole("button", { exact: true, name: locale }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    appearance.getByRole("button", { exact: true, name: skin }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(language.locator('[aria-pressed="true"]')).toHaveCount(1);
  await expect(appearance.locator('[aria-pressed="true"]')).toHaveCount(1);
};
