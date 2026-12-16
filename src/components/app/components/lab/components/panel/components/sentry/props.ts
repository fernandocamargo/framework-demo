import { isSentryLoaded, parseDsn } from "@/services/monitoring/helpers/sentry";

import { formatRelease, selectSentry } from "./helpers/events";

export default ({
  environment: { mode, SENTRY_DSN, SENTRY_ENVIRONMENT, SENTRY_RELEASE },
  session: {
    lab: { entries },
  },
}) => {
  const target = parseDsn(SENTRY_DSN);
  const events = selectSentry(entries);

  return {
    configured: Boolean(target),
    events,
    host: target?.host,
    loaded: isSentryLoaded() || events.length > 0,
    projectId: target?.projectId,
    release: formatRelease(SENTRY_RELEASE),
    stage: SENTRY_ENVIRONMENT ?? mode,
  };
};
