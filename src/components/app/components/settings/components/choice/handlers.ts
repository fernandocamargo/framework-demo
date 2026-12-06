import { choose } from "./helpers";

export const select = ({
  kind,
  label,
  session: {
    settings: {
      i18n: {
        locale: { options: locales, set: setLocale },
      },
      style: {
        skin: { options: skins, set: setSkin },
      },
    },
  },
}) => choose.bind(undefined, kind, label, locales, setLocale, skins, setSkin);
