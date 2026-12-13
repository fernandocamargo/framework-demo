export default {
  action: "Send test error to Sentry",
  events: {
    id: "Event",
    label: "Events sent to Sentry in this session",
    none: "No error captured yet. Trigger a test error above or turn on a fault in the lab — @sentry/browser stays unloaded until the first failure.",
  },
  fields: {
    environment: "Environment",
    local: "local",
    missing: "Set SENTRY_DSN to enable",
    release: "Release",
    sdk: "SDK",
    target: "Target",
  },
  intro:
    "Every error boundary, read, write, and handler flows through root/failure.ts. @sentry/browser loads lazily on the first failure.",
  status: {
    dormant: "Dormant · 0 KB loaded",
    loaded: "Loaded lazily",
    unconfigured: "Not configured",
  },
  title: "Sentry error pipeline",
};
