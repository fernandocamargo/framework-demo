import { create } from "./helpers/choices";

export default ({
  className,
  i18n: {
    close,
    language,
    mode: modeLabel,
    preferences,
    skin: skinLabel,
    title,
  },
  session: {
    settings: {
      i18n: {
        locale,
        locale: { options: locales },
      },
      style: {
        mode,
        mode: { options: modes },
        skin,
        skin: { options: skins },
      },
    },
  },
}) => (
  <div className={className}>
    <button popoverTarget="preferences" type="button">
      {preferences({ locale, skin })}
    </button>
    <dialog
      aria-label={preferences({ locale, skin })}
      data-react-aria-top-layer="true"
      id="preferences"
      popover="auto"
    >
      <header role="presentation">
        <h2>{title}</h2>
        <button
          aria-label={close}
          popoverTarget="preferences"
          popoverTargetAction="hide"
          type="button"
        >
          <span aria-hidden="true">×</span>
          {close}
        </button>
      </header>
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
      {!!modes.length && (
        <fieldset>
          <legend>{modeLabel}</legend>
          <menu>{modes.map(create.bind(undefined, "mode", mode))}</menu>
        </fieldset>
      )}
    </dialog>
  </div>
);
