import { Button } from "react-aria-components";

import { entries } from "./helpers/entries";
import { count, countFriction, shortSession } from "./helpers/format";

export default ({
  className,
  handlers: { reset },
  i18n: {
    beatsLabel,
    empty,
    frictionLabel,
    intro,
    listLabel,
    reset: resetLabel,
    sessionLabel,
    title,
  },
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
