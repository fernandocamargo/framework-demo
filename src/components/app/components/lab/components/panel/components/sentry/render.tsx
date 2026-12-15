import { Button } from "react-aria-components";

import Issues from "./components/issues";
import ReadProbe from "./components/read-probe";
import RenderProbe from "./components/render-probe";
import { isEmpty, render } from "./helpers/events";

export default ({
  className,
  configured,
  events,
  handlers: { probeHandler, probeRead, probeRender, reset },
  host,
  i18n: {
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
    probes: {
      handler: handlerLabel,
      label: probesLabel,
      read: readLabel,
      render: renderLabel,
    },
    status: { dormant, loaded: loadedLabel, unconfigured },
    title,
  },
  intl: { formatTime },
  loaded,
  projectId,
  release,
  stage,
  state: { probingRead, probingRender },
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
      <menu aria-label={probesLabel}>
        <li>
          <Button onPress={probeHandler}>{handlerLabel}</Button>
        </li>
        <li>
          <Button isDisabled={probingRead} onPress={probeRead}>
            {readLabel}
          </Button>
        </li>
        <li>
          <Button isDisabled={probingRender} onPress={probeRender}>
            {renderLabel}
          </Button>
        </li>
      </menu>
      {probingRead && <ReadProbe onReset={reset} />}
      {probingRender && <RenderProbe onReset={reset} />}
      <ol aria-label={eventsLabel}>
        {isEmpty(events) && <li data-empty="">{none}</li>}
        {render(events, eventIdLabel, formatTime)}
      </ol>
      <Issues />
    </section>
  );
};
