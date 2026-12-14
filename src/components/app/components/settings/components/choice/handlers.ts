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
        mode: { options: modes, set: setMode },
        skin: { options: skins, set: setSkin },
      },
    },
  },
}) => {
  if (kind === "locale") return choose(label, locales, setLocale);

  if (kind === "mode") return choose(label, modes, setMode);

  return choose(label, skins, setSkin);
};
