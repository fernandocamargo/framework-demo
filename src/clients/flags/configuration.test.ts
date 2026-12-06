import { OpenFeature } from "@openfeature/web-sdk";

import { read, serve } from "./configuration";
import { ready } from "./index";

test("configuration changes preserve other choices and restore targeted ways", async () => {
  await ready;
  await OpenFeature.setContext({ role: "user", targetingKey: "3" });
  const client = OpenFeature.getClient();

  await serve("stockCount", "everyone");
  expect(client.getBooleanValue("stockCount", false)).toBe(true);
  expect(read("stockCount")).toBe("everyone");
  await serve("deletions", "off");
  expect(client.getBooleanValue("deletions", true)).toBe(false);
  expect(client.getBooleanValue("stockCount", false)).toBe(true);
  await serve("largeChangeAt", "soon");
  expect(client.getNumberValue("largeChangeAt", 50)).toBe(10);
  await serve("stockCount", "admins");
  expect(client.getBooleanValue("stockCount", false)).toBe(false);
  await OpenFeature.setContext({ role: "admin", targetingKey: "1" });
  expect(client.getBooleanValue("stockCount", false)).toBe(true);
  await expect(serve("stockCount", "missing")).rejects.toThrow("Unknown way");
  expect(read("stockCount")).toBe("admins");
  await serve("deletions", "on");
  await serve("largeChangeAt", "moderators");
});
