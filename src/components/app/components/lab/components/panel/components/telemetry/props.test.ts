import { resolveSinkHost } from "./props";

test.each([
  [undefined, "https://eu.i.posthog.com", undefined],
  ["configured", "https://eu.i.posthog.com/ingest", "eu.i.posthog.com"],
  ["configured", undefined, "us.i.posthog.com"],
  ["configured", "invalid-host", "us.i.posthog.com"],
])("resolves the sink host from key %s and host %s", (key, host, sinkHost) => {
  expect(resolveSinkHost(key, host)).toBe(sinkHost);
});
