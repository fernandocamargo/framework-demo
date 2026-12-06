import type { Appearance } from "./types";

export default ({
  close,
  routes: { navigate },
  session: {
    lab: {
      settings: { change },
    },
    settings: {
      i18n: {
        locale,
        locale: { set: setLocale },
      },
      style: {
        skin,
        skin: { set: setSkin },
      },
    },
  },
}): Appearance & {
  change: typeof change;
  close: typeof close;
  navigate: typeof navigate;
  setLocale: typeof setLocale;
  setSkin: typeof setSkin;
} => ({ change, close, locale, navigate, setLocale, setSkin, skin });
