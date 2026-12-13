import { Button } from "react-aria-components";

import { isEmpty, render } from "./helpers/events";

export default ({
  className,
  configured,
  events,
  handlers: { probe },
  host,
  i18n: {
    action,
    events: { id: eventIdLabel, label: eventsLabel, none },
    fields: {
      environment: environmentLabel,
      local,
      missing,
      release: releaseLabel,
      sdk: sdkLabel,
      target: targetLabel,
    },
    intro,
    status: { dormant, loaded: loadedLabel, unconfigured },
    title,
  },
  intl: { formatTime },
  loaded,
  pending: { probe: probing },
  projectId,
  release,
  stage,
}) => {
  const state = !configured ? "unconfigured" : loaded ? "loaded" : "dormant";

  const statusText = !configured
    ? unconfigured
    : loaded
      ? loadedLabel
      : dormant;

  return (
    <section className={className} aria-label={title}>
      <p>{intro}</p>
      <dl>
        <div>
          <dt>{sdkLabel}</dt>
          <dd data-state={state}>{statusText}</dd>
        </div>
        <div>
          <dt>{targetLabel}</dt>
          <dd>{host && projectId ? `${host} · #${projectId}` : missing}</dd>
        </div>
        <div>
          <dt>{environmentLabel}</dt>
          <dd>{stage}</dd>
        </div>
        <div>
          <dt>{releaseLabel}</dt>
          <dd>{release ?? local}</dd>
        </div>
      </dl>
      <Button isPending={probing} onPress={probe}>
        {action}
      </Button>
      <ol aria-label={eventsLabel}>
        {isEmpty(events) && <li data-empty="">{none}</li>}
        {render(events, eventIdLabel, formatTime)}
      </ol>
    </section>
  );
};
