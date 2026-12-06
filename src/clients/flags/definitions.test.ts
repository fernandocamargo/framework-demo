import { InMemoryProvider, OpenFeature } from "@openfeature/web-sdk";

import { describe, synchronize } from "./context";
import { definitions, fallbacks } from "./definitions";
import { provider, ready } from "./index";

export const verifyRoles = async () => {
  await ready;
  const client = OpenFeature.getClient();
  await OpenFeature.setContext({ role: "guest", targetingKey: "guest" });
  expect(client.getBooleanValue("deletions", fallbacks.deletions)).toBe(true);
  expect(client.getBooleanValue("liveMap", fallbacks.liveMap)).toBe(false);
  expect(client.getBooleanValue("stockCount", fallbacks.stockCount)).toBe(
    false,
  );
  expect(client.getNumberValue("largeChangeAt", fallbacks.largeChangeAt)).toBe(
    50,
  );
  await OpenFeature.setContext({ role: "admin", targetingKey: "1" });
  expect(client.getBooleanValue("stockCount", fallbacks.stockCount)).toBe(true);
  await OpenFeature.setContext({ role: "moderator", targetingKey: "2" });
  expect(client.getNumberValue("largeChangeAt", fallbacks.largeChangeAt)).toBe(
    10,
  );
  expect(client.getBooleanValue("stockCount", fallbacks.stockCount)).toBe(
    false,
  );
  await OpenFeature.setContext({ role: "user", targetingKey: "3" });
  expect(client.getNumberValue("largeChangeAt", fallbacks.largeChangeAt)).toBe(
    50,
  );
  expect(client.getBooleanValue("stockCount", fallbacks.stockCount)).toBe(
    false,
  );
  await synchronize(describe(null));
  expect(OpenFeature.getContext()).toEqual({
    role: "guest",
    targetingKey: "guest",
  });
};

export const verifyFallbacks = async () => {
  await OpenFeature.setProviderAndWait(new InMemoryProvider());
  const client = OpenFeature.getClient();
  expect(client.getBooleanValue("deletions", fallbacks.deletions)).toBe(true);
  expect(client.getBooleanValue("liveMap", fallbacks.liveMap)).toBe(true);
  expect(client.getBooleanValue("stockCount", fallbacks.stockCount)).toBe(
    false,
  );
  expect(client.getNumberValue("largeChangeAt", fallbacks.largeChangeAt)).toBe(
    50,
  );
  await OpenFeature.setProviderAndWait(provider);
  await provider.putConfiguration(definitions);
};

test("the default configuration targets each session role", () =>
  expect(verifyRoles()).resolves.toBeUndefined());

test("missing flags use the original fallbacks", () =>
  expect(verifyFallbacks()).resolves.toBeUndefined());
