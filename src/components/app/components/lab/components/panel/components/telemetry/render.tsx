import { Button } from "react-aria-components";

import { entries } from "./helpers/entries";
import { count, countFriction, shortSession } from "./helpers/format";

export default ({
  className,
  handlers: { reset },
  i18n: {
    beatsLabel,
    cookieless,
    empty,
    frictionLabel,
    intro,
    listLabel,
    localOnly,
    reset: resetLabel,
    sessionLabel,
    sinkLabel,
    title,
  },
  sinkHost,
  state: {
    context: { events },
  },
}) => (
  <section className={className} aria-label={title}>
    <p>{intro}</p>
    <dl>
      <div>
        <dt>{sessionLabel}</dt>
        <dd>{shortSession(events)}</dd>
      </div>
      <div>
        <dt>{beatsLabel}</dt>
        <dd>{count(events)}</dd>
      </div>
      <div>
        <dt>{frictionLabel}</dt>
        <dd>{countFriction(events)}</dd>
      </div>
      <div>
        <dt>{sinkLabel}</dt>
        <dd>{sinkHost ? `${sinkHost} · ${cookieless}` : localOnly}</dd>
      </div>
    </dl>
    <Button isDisabled={count(events) === 0} onPress={reset}>
      {resetLabel}
    </Button>
    <ol aria-label={listLabel}>
      {count(events) === 0 && <li>{empty}</li>}
      {entries(events)}
    </ol>
  </section>
);
