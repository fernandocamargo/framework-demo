import { Button } from "react-aria-components";
import { createPortal } from "react-dom";

import { find } from "@/helpers/portal";
import { TelemetryAnchor } from "framework/ui";

import { describe } from "./helpers/step";

export default ({
  className,
  i18n: {
    back: backLabel,
    close,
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
    finished,
    flag,
    healed,
    language,
    person,
    product,
    skin,
    slow,
  },
}) => {
  const { count, index, text, title } = describe(steps, [
    address,
    product,
    slow,
    failing,
    healed,
    person,
    flag,
    skin,
    language,
    finished,
  ]);

  return createPortal(
    <TelemetryAnchor>
      <aside
        className={className}
        aria-label={heading}
        data-react-aria-top-layer="true"
        itemType="https://schema.org/HowTo"
        itemScope
      >
        <header>
          <h2 itemProp="name">{heading}</h2>
          <Button onPress={leave}>{close}</Button>
        </header>
        <div itemProp="step" itemType="https://schema.org/HowToStep" itemScope>
          <meta content={String(index)} itemProp="position" />
          <h3 itemProp="name">{title}</h3>
          <p itemProp="text">{text}</p>
        </div>
        <progress
          aria-label={progress({ count, index })}
          max={count}
          value={index}
        >
          {progress({ count, index })}
        </progress>
        {error !== null && <p role="alert">{failed({ message: error })}</p>}
        {remote && <output>{remoteMessage}</output>}
        <menu>
          <li>
            <Button isDisabled={address} onPress={back}>
              {backLabel}
            </Button>
          </li>
          <li>
            <Button onPress={next}>{finished ? finish : nextLabel}</Button>
          </li>
        </menu>
      </aside>
    </TelemetryAnchor>,
    find() ?? document.body,
  );
};
