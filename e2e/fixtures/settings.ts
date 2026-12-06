import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

export const choose = async (page: Page, locale: string, skin: string) => {
  // The legends follow the locale: English, then Brazilian Portuguese.
  const language = page.getByRole("group", { name: /^(Language|Idioma)$/ });
  const appearance = page.getByRole("group", { name: /^(Skin|Visual)$/ });

  await language.getByRole("button", { exact: true, name: locale }).click();
  await appearance.getByRole("button", { exact: true, name: skin }).click();
  await expect(
    language.getByRole("button", { exact: true, name: locale }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    appearance.getByRole("button", { exact: true, name: skin }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(language.locator('[aria-pressed="true"]')).toHaveCount(1);
  await expect(appearance.locator('[aria-pressed="true"]')).toHaveCount(1);
};
