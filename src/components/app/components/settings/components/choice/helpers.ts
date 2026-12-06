import type languages from "@/store/slices/settings/i18n/locale/options";
import type appearances from "@/store/slices/settings/style/skin/options";

export const matches = (label: string, option: string) => option === label;

export const choose = (
  kind: "locale" | "skin",
  label: string,
  locales: typeof languages,
  setLocale: (locale: (typeof languages)[number]) => void,
  skins: typeof appearances,
  setSkin: (skin: (typeof appearances)[number]) => void,
) => {
  const locale = locales.find(matches.bind(undefined, label));
  const skin = skins.find(matches.bind(undefined, label));

  if (kind === "locale" && locale) setLocale(locale);

  if (kind === "skin" && skin) setSkin(skin);
};
