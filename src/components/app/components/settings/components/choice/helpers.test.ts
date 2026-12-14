import locales from "@/store/slices/settings/i18n/locale/options";
import modes from "@/store/slices/settings/style/mode/options";
import skins from "@/store/slices/settings/style/skin/options";

import { choose } from "./helpers";

export function verify() {
  const setLocale = vi.fn<(locale: (typeof locales)[number]) => void>();
  const setMode = vi.fn<(mode: (typeof modes)[number]) => void>();
  const setSkin = vi.fn<(skin: (typeof skins)[number]) => void>();

  choose(locales[1], locales, setLocale)();
  choose(modes[1], modes, setMode)();
  choose(skins[1], skins, setSkin)();
  choose("unknown", locales, setLocale)();
  choose("unknown", modes, setMode)();
  choose("unknown", skins, setSkin)();

  expect(setLocale).toHaveBeenCalledExactlyOnceWith(locales[1]);
  expect(setMode).toHaveBeenCalledExactlyOnceWith(modes[1]);
  expect(setSkin).toHaveBeenCalledExactlyOnceWith(skins[1]);
}

test("each choice accepts only a listed name", verify);
