import { OpenFeatureProvider } from "@openfeature/react-sdk";
import { Button, Tab, TabList, TabPanel, Tabs } from "react-aria-components";

import Flags from "@/components/app/components/flags/components/list";

import Renders from "./components/renders";
import Sentry from "./components/sentry";
import Telemetry from "./components/telemetry";
import { isEmpty, render } from "./helpers/entries";
import { watchEscape } from "./helpers/escape";

export default ({
  activeFaults,
  className,
  entries,
  failedCount,
  failureRate,
  force,
  handlers: {
    chooseFailures,
    chooseLatency,
    chooseLifetime,
    chooseOffline,
    chooseStatus,
    close,
    expire,
    forget,
    revoke,
    sellOut,
  },
  i18n: {
    actions: {
      expire: expireLabel,
      forget: forgetLabel,
      revoke: revokeLabel,
      sellOut: sellOutLabel,
    },
    close: closeLabel,
    failures: { label: failuresLabel, value: failuresValue },
    force: { label: statusLabel, ok },
    intro,
    kinds,
    latency: { label: latencyLabel, value: latencyValue },
    offline: disconnected,
    requests: { label: networkLabel, none },
    status,
    summary: { events: eventsLabel, failed: failedLabel, faults: faultsLabel },
    tabs: {
      flags,
      flagsTitle,
      label: tabsLabel,
      network: networkTab,
      renders: rendersTab,
      sentry: sentryTab,
      telemetry: telemetryTab,
    },
    title,
    token: { label: tokenLabel, minutes },
  },
  intl: { formatTime },
  latency,
  offline,
  pending: {
    expire: expiring,
    forget: forgetting,
    revoke: revoking,
    sellOut: sellingOut,
  },
  product,
  tokenMinutes,
}) => (
  <aside
    ref={watchEscape.bind(undefined, close)}
    className={className}
    aria-label={title}
    data-react-aria-top-layer="true"
    id="network-lab"
    itemType="https://schema.org/SoftwareApplication"
    itemScope
  >
    <header>
      <div>
        <h2 itemProp="name">{title}</h2>
        {activeFaults > 0 ? (
          <strong>{status({ count: activeFaults })}</strong>
        ) : (
          <output>{status({ count: activeFaults })}</output>
        )}
      </div>
      <Button aria-label={closeLabel} onPress={close}>
        <span aria-hidden="true">×</span>
      </Button>
    </header>
    <div>
      <p itemProp="description">{intro}</p>
      <section>
        <div>
          <div>
            <label>
              {latencyLabel}
              <input
                aria-label={latencyLabel}
                max={3000}
                min={0}
                onChange={chooseLatency}
                step={250}
                type="range"
                value={latency}
              />
            </label>
            <output>{latencyValue({ ms: latency })}</output>
          </div>
          <div>
            <label>
              {failuresLabel}
              <input
                aria-label={failuresLabel}
                max={100}
                min={0}
                step={10}
                type="range"
                value={Math.round(failureRate * 100)}
                onChange={chooseFailures}
              />
            </label>
            <output>
              {failuresValue({ percent: Math.round(failureRate * 100) })}
            </output>
          </div>
        </div>
        <fieldset>
          <legend>{statusLabel}</legend>
          <label>
            <input
              name="lab-status"
              type="radio"
              value="0"
              checked={force === 0}
              onChange={chooseStatus}
            />
            {ok}
          </label>
          <label>
            <input
              name="lab-status"
              type="radio"
              value="500"
              checked={force === 500}
              onChange={chooseStatus}
            />
            500
          </label>
          <label>
            <input
              name="lab-status"
              type="radio"
              value="429"
              checked={force === 429}
              onChange={chooseStatus}
            />
            429
          </label>
        </fieldset>
        <fieldset>
          <legend>{tokenLabel}</legend>
          <label>
            <input
              name="lab-lifetime"
              type="radio"
              value="1"
              checked={tokenMinutes === 1}
              onChange={chooseLifetime}
            />
            {minutes({ minutes: 1 })}
          </label>
          <label>
            <input
              name="lab-lifetime"
              type="radio"
              value="5"
              checked={tokenMinutes === 5}
              onChange={chooseLifetime}
            />
            {minutes({ minutes: 5 })}
          </label>
          <label>
            <input
              name="lab-lifetime"
              type="radio"
              value="30"
              checked={tokenMinutes === 30}
              onChange={chooseLifetime}
            />
            {minutes({ minutes: 30 })}
          </label>
        </fieldset>
        <label>
          <input
            aria-checked={offline}
            checked={offline}
            onChange={chooseOffline}
            role="switch"
            type="checkbox"
          />
          {disconnected}
        </label>
        <menu>
          <li>
            <Button isPending={expiring} onPress={expire}>
              {expireLabel}
            </Button>
          </li>
          <li>
            <Button isPending={revoking} onPress={revoke}>
              {revokeLabel}
            </Button>
          </li>
          <li>
            <Button isPending={forgetting} onPress={forget}>
              {forgetLabel}
            </Button>
          </li>
          <li>
            <Button
              isDisabled={product === undefined}
              isPending={sellingOut}
              onPress={sellOut}
            >
              {sellOutLabel}
            </Button>
          </li>
        </menu>
      </section>
      <Tabs>
        <TabList aria-label={tabsLabel}>
          <Tab id="network">{networkTab}</Tab>
          <Tab id="flags">{flags}</Tab>
          <Tab id="renders">{rendersTab}</Tab>
          <Tab id="sentry">{sentryTab}</Tab>
          <Tab id="telemetry">{telemetryTab}</Tab>
        </TabList>
        <TabPanel id="network">
          <ol aria-label={networkLabel}>
            {isEmpty(entries) && <li>{none}</li>}
            {render(entries, kinds, formatTime)}
          </ol>
        </TabPanel>
        <TabPanel id="flags">
          <section aria-label={flagsTitle}>
            <OpenFeatureProvider>
              <Flags />
            </OpenFeatureProvider>
          </section>
        </TabPanel>
        <TabPanel id="renders">
          <Renders />
        </TabPanel>
        <TabPanel id="sentry">
          <Sentry />
        </TabPanel>
        <TabPanel id="telemetry">
          <Telemetry />
        </TabPanel>
      </Tabs>
    </div>
    <footer>
      <div>
        <span>{eventsLabel}</span>
        <output>{entries.length}</output>
      </div>
      <div>
        <span>{faultsLabel}</span>
        {activeFaults > 0 ? (
          <strong>{activeFaults}</strong>
        ) : (
          <output>{activeFaults}</output>
        )}
      </div>
      <div>
        <span>{failedLabel}</span>
        {failedCount > 0 ? (
          <strong>{failedCount}</strong>
        ) : (
          <output>{failedCount}</output>
        )}
      </div>
    </footer>
  </aside>
);
