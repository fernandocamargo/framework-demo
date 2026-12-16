import type { Appearance } from "@/components/app/components/tour/components/panel/types";

export const restore = (
  before: Appearance | null,
  setLocale: (locale: Appearance["locale"]) => void,
  setSkin: (skin: Appearance["skin"]) => void,
) => {
  if (!before) return;

  setSkin(before.skin);
  setLocale(before.locale);
};

export const restoreSkin = (
  before: Appearance | null,
  setSkin: (skin: Appearance["skin"]) => void,
) => {
  if (before) setSkin(before.skin);
};

export const restoreLocale = (
  before: Appearance | null,
  setLocale: (locale: Appearance["locale"]) => void,
) => {
  if (before) setLocale(before.locale);
};
