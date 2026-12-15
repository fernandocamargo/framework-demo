import { OpenFeature } from "@openfeature/web-sdk";

import { canSync, connect, read, serve, storageKey } from "./configuration";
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

test("stored overrides initialize and storage events update the provider without rebroadcasting", async () => {
  await ready;
  expect(canSync(window)).toBe(false);
  const onError = vi.fn<() => void>();
  const write = vi.spyOn(Storage.prototype, "setItem");

  window.localStorage.setItem(storageKey, JSON.stringify({ deletions: "off" }));
  const disconnect = connect(window, onError);

  try {
    expect(read("deletions")).toBe("off");

    window.localStorage.setItem(
      storageKey,
      JSON.stringify({
        deletions: "on",
        liveMap: "invalid",
        stockCount: "everyone",
      }),
    );
    write.mockClear();
    window.dispatchEvent(new StorageEvent("storage", { key: storageKey }));

    expect(read("deletions")).toBe("on");
    expect(read("liveMap")).toBe("off");
    expect(read("stockCount")).toBe("everyone");
    expect(write).not.toHaveBeenCalled();
    expect(onError).not.toHaveBeenCalled();
  } finally {
    disconnect();
    write.mockRestore();
    window.localStorage.removeItem(storageKey);
    await serve("deletions", "on");
    await serve("stockCount", "admins");
  }
});
