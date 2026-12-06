import { create } from "./helpers/choices";

export default ({
  className,
  i18n: { language, skin: skinLabel },
  session: {
    settings: {
      i18n: {
        locale,
        locale: { options: locales },
      },
      style: {
        skin,
        skin: { options: skins },
      },
    },
  },
}) => (
  <div className={className}>
    {!!locales.length && (
      <fieldset>
        <legend>{language}</legend>
        <menu>{locales.map(create.bind(undefined, "locale", locale))}</menu>
      </fieldset>
    )}
    {!!skins.length && (
      <fieldset>
        <legend>{skinLabel}</legend>
        <menu>{skins.map(create.bind(undefined, "skin", skin))}</menu>
      </fieldset>
    )}
  </div>
);
