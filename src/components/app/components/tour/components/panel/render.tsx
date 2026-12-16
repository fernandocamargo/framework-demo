import { Button } from "react-aria-components";
import { createPortal } from "react-dom";

import { portalContainer, TelemetryAnchor } from "framework/ui";

import { watchEscape } from "./helpers/escape";
import { describe } from "./helpers/step";

export default ({
  className,
  i18n: {
    back: backLabel,
    close,
    errorText,
    failed,
    finish,
    next: nextLabel,
    progress,
    remote: remoteMessage,
    steps,
    title: heading,
  },
  state: {
    address,
    context: { error, remote },
    events: { back, leave, next },
    failing,
    flag,
    language,
    monolith,
    person,
    product,
    report,
    skin,
    slow,
  },
}) => {
  const { count, index, name, text, title } = describe(steps, [
    address,
    product,
    report,
    slow,
    failing,
    person,
    flag,
    skin,
    monolith,
    language,
  ]);

  return createPortal(
    <TelemetryAnchor>
      <aside
        ref={watchEscape.bind(undefined, leave)}
        className={className}
        aria-label={heading}
        data-react-aria-top-layer="true"
        data-step={name}
        itemType="https://schema.org/HowTo"
        itemScope
      >
        <header>
          <div>
            <h2 itemProp="name">{heading}</h2>
            <span aria-hidden="true">
              {index} / {count}
            </span>
          </div>
          <Button aria-label={close} onPress={leave}>
            <span aria-hidden="true">×</span>
          </Button>
        </header>
        <progress
          aria-label={progress({ count, index })}
          max={count}
          value={index}
        >
          {progress({ count, index })}
        </progress>
        <div
          data-step-body=""
          itemProp="step"
          itemType="https://schema.org/HowToStep"
          key={index}
          itemScope
        >
          <meta content={String(index)} itemProp="position" />
          <h3 itemProp="name">{title}</h3>
          <p itemProp="text">{person && error !== null ? errorText : text}</p>
        </div>
        {error !== null && <p role="alert">{failed({ message: error })}</p>}
        {remote && <output>{remoteMessage}</output>}
        <menu>
          <li aria-hidden="true" data-keys="">
            <kbd>,</kbd>
            <kbd>.</kbd>
            <kbd>Esc</kbd>
          </li>
          <li>
            <Button isDisabled={address} onPress={back}>
              {backLabel}
            </Button>
          </li>
          <li>
            <Button data-primary="true" onPress={next}>
              {language ? finish : nextLabel}
            </Button>
          </li>
        </menu>
      </aside>
    </TelemetryAnchor>,
    portalContainer() ?? document.body,
  );
};
