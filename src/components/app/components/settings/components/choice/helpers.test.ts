import locales from "@/store/slices/settings/i18n/locale/options";
import skins from "@/store/slices/settings/style/skin/options";

import { choose } from "./helpers";

export function verify() {
  const setLocale = vi.fn<(locale: (typeof locales)[number]) => void>();
  const setSkin = vi.fn<(skin: (typeof skins)[number]) => void>();

  choose("locale", locales[1], locales, setLocale, skins, setSkin);
  expect(setLocale).toHaveBeenCalledExactlyOnceWith(locales[1]);
  expect(setSkin).not.toHaveBeenCalled();
  choose("skin", skins[1], locales, setLocale, skins, setSkin);
  expect(setSkin).toHaveBeenCalledExactlyOnceWith(skins[1]);
  choose("locale", "unknown", locales, setLocale, skins, setSkin);
  choose("skin", "unknown", locales, setLocale, skins, setSkin);
  expect(setLocale).toHaveBeenCalledTimes(1);
  expect(setSkin).toHaveBeenCalledTimes(1);
}

test(
  "each choice writes only its slice and accepts only a listed name",
  verify,
);
