export default {
  actions: {
    expire: "Expire the access token",
    forget: "Forget local changes",
    revoke: "Revoke the refresh token",
    sellOut: "Sell out the product being edited",
  },
  close: "Close the network lab",
  failures: { label: "Requests that fail", value: "{percent, number}%" },
  force: { label: "Every request answers", ok: "As it should" },
  intro:
    "These change the API client's settings while the app runs. Nothing else in the app knows.",
  kinds: {
    failed: "failed",
    fault: "fault",
    read: "read",
    refresh: "refresh",
    request: "request",
    retry: "retry",
    sentry: "sentry",
    stale: "stale",
    write: "write",
  },
  latency: { label: "Latency", value: "{ms, number} ms" },
  offline: "Offline",
  requests: {
    label: "The API client's latest requests",
    none: "No request yet.",
  },
  status: "{count, plural, =0 {Nominal} one {# fault on} other {# faults on}}",
  summary: {
    events: "Events",
    failed: "Failed",
    faults: "Faults",
  },
  tabs: {
    flags: "Flags",
    flagsTitle: "Feature flags",
    label: "Activity",
    network: "API client",
    renders: "Renders",
    sentry: "Sentry",
  },
  title: "Network lab",
  token: {
    label: "Access token lifetime, from the next sign-in or refresh",
    minutes: "{minutes, number} min",
  },
};
